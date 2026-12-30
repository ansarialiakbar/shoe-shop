import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  CHAPTERS,
  DEFAULT_CONFIG,
  ENERGY_PRESETS,
  computeEditionName,
  hslToHex,
  nameForHue,
  sanitizeHeelStamp,
  type CartItem,
  type ChapterId,
  type ChapterMeta,
  type DetailTargetId,
  type EnergyPresetId,
  type SneakerConfig,
  type UpperMaterialId,
} from '../data/presets';
import {
  getShoeModelById,
  type ShoeModelId,
  type ShoeModelSpec,
} from '../data/shoes';

const STORAGE_KEY_LOOK = 'polar_saved_look_v1';
const STORAGE_KEY_CART = 'polar_cart_v1';

export interface FlyingShoeEvent {
  id: string;
  config: SneakerConfig;
  modelName: string;
  startX: number;
  startY: number;
  startWidth: number;
  targetX: number;
  targetY: number;
}

export interface AddToBagOptions {
  originRect?: DOMRect | { left: number; top: number; width: number; height: number } | null;
  modelId?: ShoeModelId;
  useModelDefaults?: boolean;
  openDrawer?: boolean;
}

interface ConfiguratorContextValue {
  config: SneakerConfig;
  activeShoe: ShoeModelSpec;
  editionName: string;
  activeChapter: ChapterId;
  activeChapterMeta: ChapterMeta;
  scrollProgress: number;
  cart: CartItem[];
  cartCount: number;
  visibleCartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isInspectLayers: boolean;
  colorChangeCount: number;
  bagPulseCount: number;
  flyingShoes: FlyingShoeEvent[];
  toastMessage: string | null;
  hasSavedLook: boolean;
  selectedHue: number;

  setActiveChapter: (chapter: ChapterId) => void;
  setScrollProgress: (value: number) => void;
  selectShoeModel: (modelId: ShoeModelId) => void;
  setUpperMaterial: (material: UpperMaterialId) => void;
  selectEnergyPreset: (presetId: Exclude<EnergyPresetId, 'custom'>) => void;
  setCustomHue: (hue: number) => void;
  setDetailTarget: (target: DetailTargetId) => void;
  applyDetailSwatch: (hex: string, label?: string) => void;
  setSliderValue: (
    field: 'accentIntensity' | 'textureSheen' | 'detailContrast' | 'finishGloss',
    value: number
  ) => void;
  setSelectedSize: (size: string) => void;
  setHeelStamp: (stamp: string) => void;
  toggleInspectLayers: () => void;
  setInspectLayers: (open: boolean) => void;
  resetConfig: () => void;

  addToBag: (options?: AddToBagOptions) => void;
  completeFlyingShoe: (id: string) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  saveCurrentLook: () => void;
  showToast: (msg: string) => void;
  scrollToChapter: (chapter: ChapterId) => void;
}

const ConfiguratorContext = createContext<ConfiguratorContextValue | null>(null);

function loadStoredConfig(): SneakerConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LOOK);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SneakerConfig>;
    const model = getShoeModelById(parsed.modelId);
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      modelId: model.id,
      heelStamp: sanitizeHeelStamp(parsed.heelStamp ?? ''),
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_CART);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<CartItem>[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Partial<CartItem> & { id: string; config: SneakerConfig } =>
        Boolean(item && item.id && item.config)
      )
      .map((item) => {
        const model = getShoeModelById(item.modelId ?? item.config.modelId);
        return {
          id: item.id,
          modelId: model.id,
          modelName: item.modelName ?? model.name,
          config: { ...DEFAULT_CONFIG, ...item.config, modelId: model.id },
          unitPrice: typeof item.unitPrice === 'number' ? item.unitPrice : model.price,
          quantity: typeof item.quantity === 'number' ? item.quantity : 1,
          addedAt: typeof item.addedAt === 'number' ? item.addedAt : Date.now(),
        };
      });
  } catch {
    return [];
  }
}

function buildOriginCoords(
  originRect: AddToBagOptions['originRect']
): { startX: number; startY: number; startWidth: number } {
  if (originRect && originRect.width > 0) {
    return {
      startX: originRect.left + originRect.width / 2,
      startY: originRect.top + originRect.height / 2,
      startWidth: Math.min(240, Math.max(96, originRect.width * 0.92)),
    };
  }

  // Fallback to central sneaker stage origin so the drop always sweeps top-to-bottom
  const stageEl = document.querySelector('[data-sneaker-origin]');
  if (stageEl) {
    const rect = stageEl.getBoundingClientRect();
    return {
      startX: rect.left + rect.width / 2,
      startY: rect.top + rect.height * 0.44,
      startWidth: Math.min(230, Math.max(130, rect.width * 0.44)),
    };
  }

  return {
    startX: window.innerWidth / 2,
    startY: window.innerHeight * 0.36,
    startWidth: 180,
  };
}

function getBagTargetCoords(): { targetX: number; targetY: number } {
  const floatingBag = document.querySelector('[data-bag-target="floating"]');
  if (floatingBag) {
    const rect = floatingBag.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        targetX: rect.left + rect.width / 2,
        targetY: rect.top + rect.height / 2,
      };
    }
  }

  const headerBag = document.querySelector('[data-bag-target="header"]');
  if (headerBag) {
    const rect = headerBag.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        targetX: rect.left + rect.width / 2,
        targetY: rect.top + rect.height / 2,
      };
    }
  }

  return {
    targetX: window.innerWidth - 52,
    targetY: window.innerHeight - 44,
  };
}

export function ConfiguratorProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SneakerConfig>(loadStoredConfig);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isInspectLayers, setInspectLayers] = useState(false);
  const [colorChangeCount, setColorChangeCount] = useState(0);
  const [bagPulseCount, setBagPulseCount] = useState(0);
  const [flyingShoes, setFlyingShoes] = useState<FlyingShoeEvent[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedHue, setSelectedHue] = useState(218);
  const flySeqRef = useRef(0);

  const [hasSavedLook, setHasSavedLook] = useState<boolean>(() => {
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY_LOOK));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  const activeShoe = useMemo(
    () => getShoeModelById(config.modelId),
    [config.modelId]
  );

  const selectShoeModel = useCallback(
    (modelId: ShoeModelId) => {
      const model = getShoeModelById(modelId);
      const hueMap: Record<EnergyPresetId, number> = {
        cobalt: 218,
        orange: 25,
        charcoal: 225,
        custom: 218,
      };
      setSelectedHue(hueMap[model.defaultStyle.energyPresetId]);
      setConfig((prev) => ({
        ...prev,
        ...model.defaultStyle,
        modelId: model.id,
        selectedSize: prev.selectedSize,
        heelStamp: prev.heelStamp,
        detailTarget: prev.detailTarget,
      }));
      setColorChangeCount((c) => c + 1);
      showToast(`${model.name} · $${model.price.toFixed(2)}`);
    },
    [showToast]
  );

  const setUpperMaterial = useCallback(
    (material: UpperMaterialId) => {
      setConfig((prev) => ({
        ...prev,
        upperMaterial: material,
        primaryColor: material === 'cobalt-knit' ? '#1255DB' : '#F2F3F5',
        mudguardColor: material === 'cobalt-knit' ? '#0A2E82' : '#DDE1E9',
        eyeletsColor: material === 'cobalt-knit' ? '#0047D1' : '#18181B',
      }));
      setColorChangeCount((c) => c + 1);
      showToast(material === 'cobalt-knit' ? 'Cobalt Knit applied' : 'White Mesh applied');
    },
    [showToast]
  );

  const selectEnergyPreset = useCallback(
    (presetId: Exclude<EnergyPresetId, 'custom'>) => {
      const preset = ENERGY_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;
      const hueMap = { cobalt: 218, orange: 25, charcoal: 225 };
      setSelectedHue(hueMap[presetId]);
      setConfig((prev) => ({
        ...prev,
        energyPresetId: preset.id,
        energyName: preset.name,
        primaryColor: preset.primaryColor,
        mudguardColor: preset.mudguardColor,
        heelAccentColor: preset.heelAccentColor,
        outsoleColor: preset.outsoleColor,
        laceColor: preset.laceColor,
        eyeletsColor: preset.eyeletsColor,
        upperMaterial: preset.id === 'cobalt' ? 'cobalt-knit' : prev.upperMaterial,
      }));
      setColorChangeCount((c) => c + 1);
    },
    []
  );

  const setCustomHue = useCallback((hue: number) => {
    const normalized = ((hue % 360) + 360) % 360;
    setSelectedHue(normalized);
    const primary = hslToHex(normalized, 88, 50);
    const mudguard = hslToHex(normalized, 72, 26);
    const complement = hslToHex((normalized + 150) % 360, 94, 52);
    setConfig((prev) => ({
      ...prev,
      energyPresetId: 'custom',
      energyName: nameForHue(normalized),
      primaryColor: primary,
      mudguardColor: mudguard,
      heelAccentColor: complement,
      eyeletsColor: mudguard,
    }));
    setColorChangeCount((c) => c + 1);
  }, []);

  const setDetailTarget = useCallback((target: DetailTargetId) => {
    setConfig((prev) => ({ ...prev, detailTarget: target }));
  }, []);

  const applyDetailSwatch = useCallback(
    (hex: string, label?: string) => {
      setConfig((prev) => {
        const target = prev.detailTarget;
        if (target === 'laces') {
          return { ...prev, detailColor: hex, laceColor: hex };
        }
        if (target === 'accents') {
          return { ...prev, detailColor: hex, heelAccentColor: hex, eyeletsColor: hex };
        }
        if (target === 'outsole') {
          return { ...prev, detailColor: hex, outsoleColor: hex };
        }
        return {
          ...prev,
          detailColor: hex,
          laceColor: hex,
          eyeletsColor: hex,
          heelAccentColor: hex,
          outsoleColor: hex,
        };
      });
      setColorChangeCount((c) => c + 1);
      if (label) {
        showToast(`Detail set to ${label}`);
      }
    },
    [showToast]
  );

  const setSliderValue = useCallback(
    (
      field: 'accentIntensity' | 'textureSheen' | 'detailContrast' | 'finishGloss',
      value: number
    ) => {
      const clamped = Math.max(0, Math.min(100, Math.round(value)));
      setConfig((prev) => ({ ...prev, [field]: clamped }));
    },
    []
  );

  const setSelectedSize = useCallback((size: string) => {
    setConfig((prev) => ({ ...prev, selectedSize: size }));
  }, []);

  const setHeelStamp = useCallback((stamp: string) => {
    const clean = sanitizeHeelStamp(stamp);
    setConfig((prev) => ({ ...prev, heelStamp: clean }));
  }, []);

  const toggleInspectLayers = useCallback(() => {
    setInspectLayers((prev) => {
      const next = !prev;
      showToast(next ? 'Inspecting exploded layers' : 'Layers locked together');
      return next;
    });
  }, [showToast]);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_CONFIG);
    setSelectedHue(218);
    setInspectLayers(false);
    setColorChangeCount((c) => c + 1);
    showToast('Build reset to studio default');
  }, [showToast]);

  const editionName = useMemo(() => computeEditionName(config), [config]);

  const saveCurrentLook = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_LOOK, JSON.stringify(config));
      setHasSavedLook(true);
      showToast(`Saved ${activeShoe.shortName} · "${editionName}"`);
    } catch {
      showToast('Look ready for checkout');
    }
  }, [activeShoe.shortName, config, editionName, showToast]);

  const completeFlyingShoe = useCallback((id: string) => {
    let landedModelName = '';
    setFlyingShoes((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found) landedModelName = found.modelName;
      return prev.filter((item) => item.id !== id);
    });
    setBagPulseCount((c) => c + 1);
    if (landedModelName) {
      showToast(`Added to bag · ${landedModelName}`);
    }
  }, [showToast]);

  const addToBag = useCallback(
    (options?: AddToBagOptions) => {
      const targetModel = getShoeModelById(options?.modelId ?? config.modelId);
      const itemConfig: SneakerConfig = options?.useModelDefaults
        ? {
            ...DEFAULT_CONFIG,
            ...targetModel.defaultStyle,
            modelId: targetModel.id,
            selectedSize: config.selectedSize,
            heelStamp: config.heelStamp,
          }
        : {
            ...config,
            modelId: targetModel.id,
          };

      const itemEdition = computeEditionName(itemConfig);
      const signature = [
        targetModel.id,
        itemEdition,
        itemConfig.upperMaterial,
        itemConfig.primaryColor,
        itemConfig.mudguardColor,
        itemConfig.laceColor,
        itemConfig.outsoleColor,
        itemConfig.selectedSize,
        itemConfig.heelStamp,
        itemConfig.accentIntensity,
        itemConfig.textureSheen,
        itemConfig.detailContrast,
        itemConfig.finishGloss,
      ].join('|');

      // Add immediately so cart state is always consistent even on rapid clicks / reload
      setCart((prev) => {
        const existing = prev.find((item) => item.id === signature);
        if (existing) {
          return prev.map((item) =>
            item.id === signature
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          {
            id: signature,
            modelId: targetModel.id,
            modelName: targetModel.name,
            config: itemConfig,
            unitPrice: targetModel.price,
            quantity: 1,
            addedAt: Date.now(),
          },
          ...prev,
        ];
      });

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setBagPulseCount((c) => c + 1);
        showToast(`Added to bag · ${targetModel.name}`);
      } else {
        const origin = buildOriginCoords(options?.originRect);
        const target = getBagTargetCoords();
        flySeqRef.current += 1;
        const flyId = `fly-${Date.now()}-${flySeqRef.current}`;

        setFlyingShoes((prev) => [
          ...prev,
          {
            id: flyId,
            config: itemConfig,
            modelName: targetModel.name,
            startX: origin.startX,
            startY: origin.startY,
            startWidth: origin.startWidth,
            targetX: target.targetX,
            targetY: target.targetY,
          },
        ]);
      }

      if (options?.openDrawer) {
        setCartOpen(true);
      }
    },
    [config, showToast]
  );

  const updateCartQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const scrollToChapter = useCallback((chapterId: ChapterId) => {
    const meta = CHAPTERS.find((c) => c.id === chapterId);
    if (!meta) return;
    const el = document.getElementById(meta.anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const activeChapterMeta = useMemo(
    () => CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0],
    [activeChapter]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  // Badge increments the instant each flying shoe arrives in the bag
  const visibleCartCount = Math.max(0, cartCount - flyingShoes.length);

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
    [cart]
  );

  const value = useMemo<ConfiguratorContextValue>(
    () => ({
      config,
      activeShoe,
      editionName,
      activeChapter,
      activeChapterMeta,
      scrollProgress,
      cart,
      cartCount,
      visibleCartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      isInspectLayers,
      colorChangeCount,
      bagPulseCount,
      flyingShoes,
      toastMessage,
      hasSavedLook,
      selectedHue,
      setActiveChapter,
      setScrollProgress,
      selectShoeModel,
      setUpperMaterial,
      selectEnergyPreset,
      setCustomHue,
      setDetailTarget,
      applyDetailSwatch,
      setSliderValue,
      setSelectedSize,
      setHeelStamp,
      toggleInspectLayers,
      setInspectLayers,
      resetConfig,
      addToBag,
      completeFlyingShoe,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      setCartOpen,
      setSearchOpen,
      saveCurrentLook,
      showToast,
      scrollToChapter,
    }),
    [
      config,
      activeShoe,
      editionName,
      activeChapter,
      activeChapterMeta,
      scrollProgress,
      cart,
      cartCount,
      visibleCartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      isInspectLayers,
      colorChangeCount,
      bagPulseCount,
      flyingShoes,
      toastMessage,
      hasSavedLook,
      selectedHue,
      selectShoeModel,
      setUpperMaterial,
      selectEnergyPreset,
      setCustomHue,
      setDetailTarget,
      applyDetailSwatch,
      setSliderValue,
      setSelectedSize,
      setHeelStamp,
      toggleInspectLayers,
      resetConfig,
      addToBag,
      completeFlyingShoe,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      saveCurrentLook,
      showToast,
      scrollToChapter,
    ]
  );

  return (
    <ConfiguratorContext.Provider value={value}>
      {children}
    </ConfiguratorContext.Provider>
  );
}

export function useConfigurator(): ConfiguratorContextValue {
  const ctx = useContext(ConfiguratorContext);
  if (!ctx) {
    throw new Error('useConfigurator must be used within a ConfiguratorProvider');
  }
  return ctx;
}
