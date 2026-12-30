import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  BASE_PRICE,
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

const STORAGE_KEY_LOOK = 'polar_saved_look_v1';
const STORAGE_KEY_CART = 'polar_cart_v1';

interface ConfiguratorContextValue {
  config: SneakerConfig;
  editionName: string;
  activeChapter: ChapterId;
  activeChapterMeta: ChapterMeta;
  scrollProgress: number;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isInspectLayers: boolean;
  colorChangeCount: number;
  toastMessage: string | null;
  hasSavedLook: boolean;
  selectedHue: number;

  setActiveChapter: (chapter: ChapterId) => void;
  setScrollProgress: (value: number) => void;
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

  addToBag: () => void;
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
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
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
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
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
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedHue, setSelectedHue] = useState(218);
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
      showToast(`Saved "${editionName}"`);
    } catch {
      showToast('Look ready for checkout');
    }
  }, [config, editionName, showToast]);

  const addToBag = useCallback(() => {
    const signature = [
      editionName,
      config.upperMaterial,
      config.primaryColor,
      config.mudguardColor,
      config.laceColor,
      config.outsoleColor,
      config.selectedSize,
      config.heelStamp,
      config.accentIntensity,
      config.textureSheen,
      config.detailContrast,
      config.finishGloss,
    ].join('|');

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
          config: { ...config },
          unitPrice: BASE_PRICE,
          quantity: 1,
          addedAt: Date.now(),
        },
        ...prev,
      ];
    });
    setCartOpen(true);
    showToast(`Added ${editionName} (${config.selectedSize}) to bag`);
  }, [config, editionName, showToast]);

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

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
    [cart]
  );

  const value = useMemo<ConfiguratorContextValue>(
    () => ({
      config,
      editionName,
      activeChapter,
      activeChapterMeta,
      scrollProgress,
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      isInspectLayers,
      colorChangeCount,
      toastMessage,
      hasSavedLook,
      selectedHue,
      setActiveChapter,
      setScrollProgress,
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
      editionName,
      activeChapter,
      activeChapterMeta,
      scrollProgress,
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      isInspectLayers,
      colorChangeCount,
      toastMessage,
      hasSavedLook,
      selectedHue,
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
