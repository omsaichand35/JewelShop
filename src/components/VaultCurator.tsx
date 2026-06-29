import React, { useState } from "react";
import { JewelryItem, CommodityRates } from "../types";
import { formatINR } from "../utils";
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Film, 
  Image, 
  Sparkles, 
  CheckCircle, 
  Tag, 
  DollarSign, 
  Layers, 
  Ruler, 
  ChevronRight, 
  ArrowLeft,
  Video,
  X,
  PlusCircle,
  TrendingUp,
  Sliders,
  UploadCloud
} from "lucide-react";

interface VaultCuratorProps {
  products: JewelryItem[];
  onAddProduct: (item: JewelryItem) => void;
  onUpdateProduct: (item: JewelryItem) => void;
  onDeleteProduct?: (id: string) => void;
  commodityRates: CommodityRates;
  setCommodityRates: React.Dispatch<React.SetStateAction<CommodityRates>>;
  calculateProductPrice: (product: JewelryItem) => number;
}

export default function VaultCurator({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  commodityRates,
  setCommodityRates,
  calculateProductPrice,
}: VaultCuratorProps) {
  // Navigation states: 'list' or 'create' or 'edit'
  const [curatorView, setCuratorView] = useState<"list" | "create" | "edit">("list");
  
  // Selected product for editing
  const [editingProduct, setEditingProduct] = useState<JewelryItem | null>(null);

  // Drag and drop states
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [isDraggingVideo, setIsDraggingVideo] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    category: "Rings" as string,
    price: 5000,
    image: "",
    images: [] as string[],
    videoUrl: "",
    metal: "18k Yellow Gold",
    gemstone: "Diamond",
    carats: 1.0,
    description: "",
    specs: {
      metal: "18k Yellow Gold",
      stone: "Round Brilliant Diamond",
      clarity: "VVS1",
      color: "D (Colorless)",
      sku: ""
    },
    // Dynamic Pricing fields
    useDynamicPricing: true,
    metalType: "gold" as "gold" | "silver" | "platinum" | "none",
    metalGrams: 6,
    gemType: "diamond" as "diamond" | "emerald" | "sapphire" | "ruby" | "none",
    gemCarats: 1.0,
    makingCharges: 250
  });

  // Simple state for input of a single image URL to add to the array
  const [newImageUrl, setNewImageUrl] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const resetForm = () => {
    const skuSuffix = Math.floor(Math.random() * 9000 + 1000);
    setFormData({
      name: "",
      category: "Rings",
      price: 5000,
      image: "",
      images: [],
      videoUrl: "",
      metal: "18k Yellow Gold",
      gemstone: "Diamond",
      carats: 1.0,
      description: "",
      specs: {
        metal: "18k Yellow Gold",
        stone: "Round Brilliant Diamond",
        clarity: "VVS1",
        color: "D (Colorless)",
        sku: `LJ-CT-${skuSuffix}`
      },
      useDynamicPricing: true,
      metalType: "gold",
      metalGrams: 6,
      gemType: "diamond",
      gemCarats: 1.0,
      makingCharges: 250
    });
    setNewImageUrl("");
    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleStartCreate = () => {
    resetForm();
    setCuratorView("create");
  };

  const handleStartEdit = (product: JewelryItem) => {
    setEditingProduct(product);
    
    // Determine dynamic properties (supporting retro-compatibility)
    const metalType = product.metalType ?? (
      product.metal.toLowerCase().includes("platinum") ? "platinum" 
      : product.metal.toLowerCase().includes("silver") ? "silver" 
      : "gold"
    );
    const metalGrams = product.metalGrams ?? (
      product.category === "ring" ? 6 
      : product.category === "necklace" ? 24 
      : product.category === "earring" ? 8 
      : 18
    );
    const gemType = product.gemType ?? (
      product.gemstone.toLowerCase().includes("diamond") ? "diamond"
      : product.gemstone.toLowerCase().includes("emerald") ? "emerald"
      : product.gemstone.toLowerCase().includes("sapphire") ? "sapphire"
      : product.gemstone.toLowerCase().includes("ruby") ? "ruby"
      : "none"
    );
    const gemCarats = product.gemCarats ?? product.carats ?? 0;
    const makingCharges = product.makingCharges ?? (
      product.category === "ring" ? 250 
      : product.category === "necklace" ? 600 
      : product.category === "earring" ? 350 
      : 450
    );

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      images: product.images || [product.image],
      videoUrl: product.videoUrl || "",
      metal: product.metal,
      gemstone: product.gemstone,
      carats: product.carats,
      description: product.description,
      specs: { ...product.specs },
      useDynamicPricing: product.useDynamicPricing ?? true,
      metalType,
      metalGrams,
      gemType,
      gemCarats,
      makingCharges
    });
    setNewImageUrl("");
    setSuccessMessage("");
    setErrorMessage("");
    setCuratorView("edit");
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    if (!newImageUrl.startsWith("http://") && !newImageUrl.startsWith("https://")) {
      setErrorMessage("Please enter a valid image URL starting with http:// or https://");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, newImageUrl.trim()]
    }));
    // If primary image isn't set yet, make this the primary image
    if (!formData.image) {
      setFormData((prev) => ({ ...prev, image: newImageUrl.trim() }));
    }
    setNewImageUrl("");
    setErrorMessage("");
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setFormData((prev) => {
      const updatedImages = prev.images.filter((_, idx) => idx !== indexToRemove);
      // If we deleted the primary image from the list, update primary image to be the first available image, or empty
      const updatedPrimary = prev.image === prev.images[indexToRemove] 
        ? (updatedImages[0] || "") 
        : prev.image;
      return {
        ...prev,
        images: updatedImages,
        image: updatedPrimary
      };
    });
  };

  const handleSetPrimaryImage = (imgUrl: string) => {
    setFormData((prev) => ({
      ...prev,
      image: imgUrl
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === "checkbox";
    const checked = (e.target as HTMLInputElement).checked;

    if (name.startsWith("specs.")) {
      const specField = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        specs: {
          ...prev.specs,
          [specField]: value
        }
      }));
    } else {
      setFormData((prev) => {
        let parsedVal: any = isCheckbox ? checked : value;
        if (!isCheckbox && (
          name === "price" || 
          name === "carats" || 
          name === "metalGrams" || 
          name === "gemCarats" || 
          name === "makingCharges"
        )) {
          parsedVal = Number(value);
        }
        return {
          ...prev,
          [name]: parsedVal
        };
      });
    }
  };

  // File selection handlers
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newUrls: string[] = [];
      (Array.from(e.target.files) as File[]).forEach((file) => {
        if (file.type.startsWith("image/")) {
          const url = URL.createObjectURL(file);
          newUrls.push(url);
        }
      });
      if (newUrls.length > 0) {
        setFormData((prev) => {
          const updatedImages = [...prev.images, ...newUrls];
          return {
            ...prev,
            images: updatedImages,
            image: prev.image || newUrls[0]
          };
        });
        setSuccessMessage(`Exquisite visual assets added successfully! Added ${newUrls.length} file(s).`);
        setTimeout(() => setSuccessMessage(""), 3000);
      }
    }
  };

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type.startsWith("video/")) {
        const url = URL.createObjectURL(file);
        setFormData((prev) => ({
          ...prev,
          videoUrl: url
        }));
        setSuccessMessage("Maison presentation film deposited successfully!");
        setTimeout(() => setSuccessMessage(""), 3000);
      }
    }
  };

  // Drag over handlers
  const handleDragOverImage = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingImage(true);
  };

  const handleDragLeaveImage = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingImage(false);
  };

  const handleDropImage = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingImage(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newUrls: string[] = [];
      (Array.from(e.dataTransfer.files) as File[]).forEach((file) => {
        if (file.type.startsWith("image/")) {
          const url = URL.createObjectURL(file);
          newUrls.push(url);
        }
      });
      if (newUrls.length > 0) {
        setFormData((prev) => {
          const updatedImages = [...prev.images, ...newUrls];
          return {
            ...prev,
            images: updatedImages,
            image: prev.image || newUrls[0]
          };
        });
        setSuccessMessage(`Maison gallery assets deposited! Added ${newUrls.length} image(s).`);
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setErrorMessage("Please drop valid image files (PNG, JPG, WEBP).");
        setTimeout(() => setErrorMessage(""), 3000);
      }
    }
  };

  const handleDragOverVideo = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingVideo(true);
  };

  const handleDragLeaveVideo = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingVideo(false);
  };

  const handleDropVideo = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingVideo(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("video/")) {
        const url = URL.createObjectURL(file);
        setFormData((prev) => ({
          ...prev,
          videoUrl: url
        }));
        setSuccessMessage("360° virtual video deposited successfully!");
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setErrorMessage("Please drop valid video files (MP4, WebM).");
        setTimeout(() => setErrorMessage(""), 3000);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMessage("Product name is required.");
      return;
    }
    if (!formData.image.trim() && formData.images.length === 0) {
      setErrorMessage("At least one image is required.");
      return;
    }

    const finalImages = formData.images.length > 0 ? formData.images : [formData.image];
    const finalPrimaryImage = formData.image || finalImages[0];

    // Calculate price locally for completedProduct saving
    const finalPrice = formData.useDynamicPricing 
      ? calculateProductPrice({
          id: "temp",
          name: formData.name,
          category: formData.category,
          price: 0,
          image: finalPrimaryImage,
          metal: formData.metal,
          gemstone: formData.gemstone,
          carats: formData.carats,
          description: formData.description,
          specs: {
            metal: formData.metal,
            stone: `${formData.carats}ct ${formData.gemstone}`,
            clarity: formData.specs.clarity,
            color: formData.specs.color,
            sku: formData.specs.sku
          },
          useDynamicPricing: formData.useDynamicPricing,
          metalType: formData.metalType,
          metalGrams: formData.metalGrams,
          gemType: formData.gemType,
          gemCarats: formData.gemCarats,
          makingCharges: formData.makingCharges
        })
      : formData.price;

    const completedProduct: JewelryItem = {
      id: curatorView === "edit" && editingProduct ? editingProduct.id : `custom-${Date.now()}`,
      name: formData.name,
      category: formData.category,
      price: finalPrice,
      image: finalPrimaryImage,
      images: finalImages,
      videoUrl: formData.videoUrl.trim() || undefined,
      metal: formData.metal,
      gemstone: formData.gemstone,
      carats: formData.carats,
      description: formData.description,
      specs: {
        ...formData.specs,
        metal: formData.metal,
        stone: `${formData.carats}ct ${formData.gemstone}`
      },
      useDynamicPricing: formData.useDynamicPricing,
      metalType: formData.metalType,
      metalGrams: formData.metalGrams,
      gemType: formData.gemType,
      gemCarats: formData.gemCarats,
      makingCharges: formData.makingCharges
    };

    if (curatorView === "create") {
      onAddProduct(completedProduct);
      setSuccessMessage("Creation successfully deposited in our showroom vaults!");
      setTimeout(() => {
        setCuratorView("list");
      }, 1500);
    } else if (curatorView === "edit") {
      onUpdateProduct(completedProduct);
      setSuccessMessage("Maison masterpiece details updated successfully!");
      setTimeout(() => {
        setCuratorView("list");
      }, 1500);
    }
  };

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-200 pb-8 mb-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-2 block">
              Maison Inventory Control
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-wide font-light text-stone-900 leading-tight italic">
              The Atelier Vault Curator
            </h2>
            <p className="mt-2 text-xs text-stone-500 max-w-xl font-serif italic leading-relaxed">
              Design, upload, and catalogue precious creations. Give any product multi-angle visuals, physical descriptions, and 360° presentation films.
            </p>
          </div>
          
          {curatorView === "list" && (
            <button
              onClick={handleStartCreate}
              className="mt-4 md:mt-0 px-5 py-3 bg-stone-900 text-white font-serif text-xs tracking-widest uppercase hover:bg-[#b89b72] cursor-pointer transition-all flex items-center gap-2 shadow-xs"
              id="curator-create-btn"
            >
              <Plus size={14} />
              Curate New Creation
            </button>
          )}
        </div>

        {/* LIST VIEW */}
        {curatorView === "list" && (
          <div className="space-y-6">
            
            {/* LIVE MARKET COMMODITY INDEX BOARD */}
            <div className="bg-white border border-stone-200 p-6 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#b89b72]" />
              <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 text-[#b89b72]">
                    <TrendingUp size={14} />
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold">Live Commodities Exchange Index</span>
                  </div>
                  <h3 className="font-serif text-lg font-light text-stone-900 mt-1 italic">
                    Maison Value Calibration Console
                  </h3>
                  <p className="text-[11px] text-stone-500 font-sans mt-1">
                    Calibrate daily market values of precious gold, silver, platinum, and gemstones. Modifying these index values updates all jewelry prices instantly!
                  </p>
                </div>
                
                {/* Visual quick rates overview badges */}
                <div className="flex flex-wrap gap-2.5">
                  <div className="bg-amber-50/50 border border-amber-200/60 px-3 py-1.5 text-center rounded-lg">
                    <span className="text-[8px] font-mono text-amber-600 block uppercase font-medium">Gold Rate</span>
                    <span className="text-xs font-mono text-stone-800 font-bold">${commodityRates.gold}/g</span>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 px-3 py-1.5 text-center rounded-lg">
                    <span className="text-[8px] font-mono text-stone-500 block uppercase font-medium">Silver Rate</span>
                    <span className="text-xs font-mono text-stone-800 font-bold">${commodityRates.silver}/g</span>
                  </div>
                  <div className="bg-blue-50/50 border border-blue-200/50 px-3 py-1.5 text-center rounded-lg">
                    <span className="text-[8px] font-mono text-blue-600 block uppercase font-medium">Platinum Rate</span>
                    <span className="text-xs font-mono text-stone-800 font-bold">${commodityRates.platinum}/g</span>
                  </div>
                  <div className="bg-[#b89b72]/5 border border-[#b89b72]/20 px-3 py-1.5 text-center rounded-lg">
                    <span className="text-[8px] font-mono text-[#b89b72] block uppercase font-medium">Diamond Rate</span>
                    <span className="text-xs font-mono text-stone-800 font-bold">${commodityRates.diamond}/ct</span>
                  </div>
                </div>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 pt-6 border-t border-stone-100">
                {/* Gold rate slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                    <span className="uppercase tracking-wider">Gold (per gram)</span>
                    <span className="font-bold text-[#b89b72]">${commodityRates.gold}</span>
                  </div>
                  <input 
                    type="range" 
                    min="30" 
                    max="150" 
                    step="0.1"
                    value={commodityRates.gold}
                    onChange={(e) => setCommodityRates(prev => ({ ...prev, gold: Number(e.target.value) }))}
                    className="w-full accent-[#b89b72] h-1 bg-stone-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-stone-400">
                    <span>$30.00</span>
                    <span>$150.00</span>
                  </div>
                </div>

                {/* Silver rate slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                    <span className="uppercase tracking-wider">Silver (per gram)</span>
                    <span className="font-bold text-[#b89b72]">${commodityRates.silver}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="10" 
                    step="0.05"
                    value={commodityRates.silver}
                    onChange={(e) => setCommodityRates(prev => ({ ...prev, silver: Number(e.target.value) }))}
                    className="w-full accent-[#b89b72] h-1 bg-stone-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-stone-400">
                    <span>$0.50</span>
                    <span>$10.00</span>
                  </div>
                </div>

                {/* Platinum rate slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                    <span className="uppercase tracking-wider">Platinum (per gram)</span>
                    <span className="font-bold text-[#b89b72]">${commodityRates.platinum}</span>
                  </div>
                  <input 
                    type="range" 
                    min="20" 
                    max="100" 
                    step="0.1"
                    value={commodityRates.platinum}
                    onChange={(e) => setCommodityRates(prev => ({ ...prev, platinum: Number(e.target.value) }))}
                    className="w-full accent-[#b89b72] h-1 bg-stone-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-stone-400">
                    <span>$20.00</span>
                    <span>$100.00</span>
                  </div>
                </div>

                {/* Diamond rate slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                    <span className="uppercase tracking-wider">Diamond (per carat)</span>
                    <span className="font-bold text-[#b89b72]">${commodityRates.diamond}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="8000" 
                    step="50"
                    value={commodityRates.diamond}
                    onChange={(e) => setCommodityRates(prev => ({ ...prev, diamond: Number(e.target.value) }))}
                    className="w-full accent-[#b89b72] h-1 bg-stone-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-stone-400">
                    <span>$1,000</span>
                    <span>$8,000</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-none overflow-hidden shadow-xs">
              <div className="p-4 bg-stone-50 border-b border-stone-200 flex justify-between items-center">
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                  Vault Catalog ({products.length} registered assets)
                </span>
                <span className="text-[9px] font-mono text-stone-400">
                  Complies with GIA certification guidelines
                </span>
              </div>

              <div className="divide-y divide-stone-150">
                {products.map((product) => (
                  <div 
                    key={product.id}
                    className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-stone-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 bg-stone-100 border border-stone-200 overflow-hidden shrink-0">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {product.images && product.images.length > 1 && (
                          <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-stone-900/70 text-white text-[8px] font-mono rounded">
                            {product.images.length}P
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-sm font-medium text-stone-900">{product.name}</h4>
                          <span className="px-2 py-0.5 bg-stone-100 text-stone-500 text-[8px] font-mono uppercase tracking-wider">
                            {product.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#b89b72] font-mono mt-0.5 font-medium flex items-center gap-1.5 flex-wrap">
                          <span>{formatINR(calculateProductPrice(product))}</span>
                          <span className="text-[7.5px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-500 font-sans tracking-wider uppercase font-semibold">
                            {product.useDynamicPricing !== false ? "Live Commodity-Rate Model" : "Fixed Pricing Model"}
                          </span>
                        </p>
                        <div className="flex gap-4 mt-2 text-[10px] font-mono text-stone-400">
                          <span className="flex items-center gap-1">
                            <Image size={11} /> {product.images?.length || 1} Photo(s)
                          </span>
                          <span className="flex items-center gap-1">
                            <Film size={11} /> {product.videoUrl ? "360° Film Linked" : "No video presentation"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-100">
                      <button
                        onClick={() => handleStartEdit(product)}
                        className="flex-1 sm:flex-initial px-4 py-2 border border-stone-200 hover:border-[#b89b72]/40 bg-white hover:bg-stone-50 text-stone-700 text-[10px] font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        id={`curator-edit-btn-${product.id}`}
                      >
                        <Edit3 size={11} />
                        Modify Specs
                      </button>
                      {onDeleteProduct && (
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to retire ${product.name} from the active showroom?`)) {
                              onDeleteProduct(product.id);
                            }
                          }}
                          className="px-2.5 py-2 text-stone-400 hover:text-red-500 border border-transparent hover:border-stone-200 transition-colors cursor-pointer"
                          title="Retire Asset"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#b89b72]/5 border border-[#b89b72]/20 p-5 rounded-none flex items-center gap-4">
              <Sparkles className="text-[#b89b72]" size={20} />
              <p className="text-xs text-stone-600 font-serif italic leading-relaxed">
                Add beautiful high-quality imagery of rings, necklaces, bracelets, and earrings. Provide a stunning high definition video link (e.g. sample jewelry MP4 stream loops) to let clientele examine gemstone brilliance from every natural angle!
              </p>
            </div>
          </div>
        )}

        {/* CREATE OR EDIT FORM VIEW */}
        {(curatorView === "create" || curatorView === "edit") && (
          <form onSubmit={handleSubmit} className="space-y-8 bg-white border border-stone-200 p-6 sm:p-10 shadow-xs">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <button
                type="button"
                onClick={() => setCuratorView("list")}
                className="flex items-center gap-1 text-stone-400 hover:text-stone-950 font-mono text-[10px] uppercase tracking-wider"
              >
                <ArrowLeft size={12} />
                Cancel & Back
              </button>
              <h3 className="font-serif text-lg text-stone-900 italic font-light">
                {curatorView === "create" ? "Curate New Masterpiece" : `Modify Masterpiece: ${editingProduct?.name}`}
              </h3>
            </div>

            {/* Error / Success Banners */}
            {errorMessage && (
              <div className="p-3 bg-red-50 text-red-600 border border-red-200 text-xs font-mono">
                Error: {errorMessage}
              </div>
            )}
            {successMessage && (
              <div className="p-4 bg-stone-900 text-[#b89b72] border border-stone-800 text-xs font-serif italic flex items-center gap-2 animate-pulse">
                <CheckCircle size={14} />
                {successMessage}
              </div>
            )}

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Core Fields */}
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                    Product Title Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. The Queen Marie Sancy Pendant"
                    className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 bg-transparent text-sm font-serif outline-none placeholder-stone-300"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      Maison Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 bg-transparent text-xs font-sans outline-none text-stone-700"
                    >
                      <option value="Rings">Rings</option>
                      <option value="Chains">Chains</option>
                      <option value="Necklaces">Necklaces</option>
                      <option value="Bangles">Bangles</option>
                      <option value="Earrings">Earrings</option>
                      <option value="Pendants">Pendants</option>
                      <option value="Bracelets">Bracelets</option>
                      <option value="Bridal Sets">Bridal Sets</option>
                      <option value="Silver Jewellery">Silver Jewellery</option>
                      <option value="Diamond Jewellery">Diamond Jewellery</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      Valuation Model
                    </label>
                    <div className="mt-2.5 flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="useDynamicPricing"
                        name="useDynamicPricing"
                        checked={formData.useDynamicPricing}
                        onChange={handleInputChange}
                        className="accent-[#b89b72] h-4.5 w-4.5 rounded-md border-stone-300 cursor-pointer"
                      />
                      <label htmlFor="useDynamicPricing" className="text-[10px] font-mono uppercase tracking-wider text-stone-600 cursor-pointer select-none">
                        Live Commodity Rate
                      </label>
                    </div>
                  </div>
                </div>

                {/* Pricing / Calibration inputs depending on Valuation Model */}
                {formData.useDynamicPricing ? (
                  <div className="bg-stone-50 border border-stone-200/80 p-5 rounded-2xl space-y-4">
                    <span className="text-[9px] font-mono uppercase text-[#b89b72] tracking-wider block font-semibold">Commodity Pricing Formula Specs</span>
                    
                    {/* Metal selection */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">Metal Type</label>
                        <select
                          name="metalType"
                          value={formData.metalType}
                          onChange={handleInputChange}
                          className="w-full border-b border-stone-200 py-1.5 bg-transparent text-xs font-sans outline-none text-stone-700"
                        >
                          <option value="gold">Gold (AU)</option>
                          <option value="silver">Silver (AG)</option>
                          <option value="platinum">Platinum (PT)</option>
                          <option value="none">None / Thread</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">Metal Weight (g)</label>
                        <input
                          type="number"
                          name="metalGrams"
                          value={formData.metalGrams}
                          onChange={handleInputChange}
                          min="0"
                          step="0.1"
                          className="w-full border-b border-stone-200 py-1 bg-transparent text-xs font-mono outline-none text-stone-700"
                        />
                      </div>
                    </div>

                    {/* Gemstone selection */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">Gem Type</label>
                        <select
                          name="gemType"
                          value={formData.gemType}
                          onChange={handleInputChange}
                          className="w-full border-b border-stone-200 py-1.5 bg-transparent text-xs font-sans outline-none text-stone-700"
                        >
                          <option value="diamond">Diamond</option>
                          <option value="emerald">Emerald</option>
                          <option value="sapphire">Sapphire</option>
                          <option value="ruby">Ruby</option>
                          <option value="none">No Stone</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">Gem Weight (carats)</label>
                        <input
                          type="number"
                          name="gemCarats"
                          value={formData.gemCarats}
                          onChange={handleInputChange}
                          min="0"
                          step="0.01"
                          className="w-full border-b border-stone-200 py-1 bg-transparent text-xs font-mono outline-none text-stone-700"
                        />
                      </div>
                    </div>

                    {/* Making Charges */}
                    <div>
                      <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">Making & Crafting Charges ($)</label>
                      <input
                        type="number"
                        name="makingCharges"
                        value={formData.makingCharges}
                        onChange={handleInputChange}
                        min="0"
                        className="w-full border-b border-stone-200 py-1 bg-transparent text-xs font-mono outline-none text-stone-700 font-semibold"
                      />
                    </div>

                    {/* LIVE CALCULATION BOARD SHEET */}
                    <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-1 text-[#b89b72] mb-1">
                        <Sliders size={12} />
                        <span className="text-[9px] font-mono uppercase tracking-wider font-semibold">Live Valuation Calculation Sheet</span>
                      </div>
                      <div className="space-y-1.5 text-[10px] text-stone-500 font-mono">
                        {formData.metalType !== "none" && (
                          <div className="flex justify-between">
                            <span>Metal Cost ({formData.metalGrams}g × {formatINR(commodityRates[formData.metalType])}/g)</span>
                            <span>{formatINR(commodityRates[formData.metalType] * formData.metalGrams)}</span>
                          </div>
                        )}
                        {formData.gemType !== "none" && (
                          <div className="flex justify-between">
                            <span>Gem Cost ({formData.gemCarats}ct × {formatINR(commodityRates[formData.gemType])}/ct)</span>
                            <span>{formatINR(commodityRates[formData.gemType] * formData.gemCarats)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Making & Crafting Charges</span>
                          <span>{formatINR(formData.makingCharges)}</span>
                        </div>
                        <div className="flex justify-between border-t border-stone-200 pt-1.5 font-bold text-stone-900 text-xs">
                          <span>Calculated Live Price</span>
                          <span className="text-[#b89b72]">{formatINR(calculateProductPrice({
                            id: "temp",
                            name: formData.name,
                            category: formData.category,
                            price: 0,
                            image: "",
                            metal: formData.metal,
                            gemstone: formData.gemstone,
                            carats: formData.carats,
                            description: "",
                            specs: { metal: "", stone: "", clarity: "", color: "", sku: "" },
                            useDynamicPricing: true,
                            metalType: formData.metalType,
                            metalGrams: formData.metalGrams,
                            gemType: formData.gemType,
                            gemCarats: formData.gemCarats,
                            makingCharges: formData.makingCharges
                          }))}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      Valuation (Fixed INR Price)
                    </label>
                    <div className="relative">
                      <span className="absolute left-0 bottom-2 text-[#b89b72] font-mono text-xs">₹</span>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        min="1"
                        className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 pl-4 bg-transparent text-xs font-mono outline-none text-stone-700 font-semibold"
                        required
                      />
                    </div>
                    <p className="text-[9px] text-stone-400 font-sans mt-1">
                      Fixed value model does not adjust to live commodity rate changes.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      Precious Metal
                    </label>
                    <select
                      name="metal"
                      value={formData.metal}
                      onChange={handleInputChange}
                      className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 bg-transparent text-xs font-sans outline-none text-stone-700"
                    >
                      <option value="18k Yellow Gold">18k Yellow Gold</option>
                      <option value="Platinum 950">Platinum 950</option>
                      <option value="18k Rose Gold">18k Rose Gold</option>
                      <option value="18k White Gold">18k White Gold</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      Primary Gemstone
                    </label>
                    <select
                      name="gemstone"
                      value={formData.gemstone}
                      onChange={handleInputChange}
                      className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 bg-transparent text-xs font-sans outline-none text-stone-700"
                    >
                      <option value="Diamond">Diamond</option>
                      <option value="Emerald">Emerald</option>
                      <option value="Sapphire">Sapphire</option>
                      <option value="Ruby">Ruby</option>
                      <option value="Opal">Opal</option>
                      <option value="Morganite">Morganite</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      Carat Weight (ct)
                    </label>
                    <input
                      type="number"
                      name="carats"
                      value={formData.carats}
                      onChange={handleInputChange}
                      min="0.01"
                      step="0.01"
                      className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 bg-transparent text-xs font-mono outline-none text-stone-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                      SKU Reference
                    </label>
                    <input
                      type="text"
                      name="specs.sku"
                      value={formData.specs.sku}
                      onChange={handleInputChange}
                      placeholder="e.g. LJ-NC-4402"
                      className="w-full border-b border-stone-200 focus:border-[#b89b72] py-2 bg-transparent text-xs font-mono outline-none text-stone-600"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                    Masterpiece Narrative Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the light faceting, heritage cut, and master craft design of this jewel..."
                    rows={4}
                    className="w-full border border-stone-200 focus:border-[#b89b72] p-3 bg-transparent text-xs font-serif outline-none leading-relaxed placeholder-stone-300 rounded-lg shadow-inner"
                    required
                  />
                </div>

                <div className="bg-stone-50 border border-stone-150 p-4 space-y-4 rounded-xl">
                  <span className="text-[9px] font-mono uppercase text-[#b89b72] block font-semibold">Gemological Certification Specs</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[8px] font-mono text-stone-400 uppercase mb-1">Color Grade</label>
                      <input
                        type="text"
                        name="specs.color"
                        value={formData.specs.color}
                        onChange={handleInputChange}
                        placeholder="e.g. D (Colorless)"
                        className="w-full border-b border-stone-200 py-1 bg-transparent text-[10px] font-sans outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-mono text-stone-400 uppercase mb-1">Clarity Grade</label>
                      <input
                        type="text"
                        name="specs.clarity"
                        value={formData.specs.clarity}
                        onChange={handleInputChange}
                        placeholder="e.g. IF (Internally Flawless)"
                        className="w-full border-b border-stone-200 py-1 bg-transparent text-[10px] font-sans outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: MULTIPLE IMAGES & VIDEO PROVISIONS */}
              <div className="space-y-6 md:border-l md:border-stone-100 md:pl-8">
                
                {/* Dynamic Image Upload & URLs Area */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest">
                      Showroom Gallery (Multiple Photos)
                    </label>
                    <span className="text-[9px] font-mono text-[#b89b72]">
                      {formData.images.length} Image(s) Added
                    </span>
                  </div>
                  
                  <p className="text-[10px] text-stone-400 font-serif italic mb-3">
                    Drag and drop photos of your jewel directly or browse local files. Supports multiple angles, faceting macros, and lifestyle models.
                  </p>

                  {/* Photo Drag and Drop area */}
                  <div 
                    onDragOver={handleDragOverImage}
                    onDragLeave={handleDragLeaveImage}
                    onDrop={handleDropImage}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer ${
                      isDraggingImage 
                        ? "border-[#b89b72] bg-[#b89b72]/5 scale-[1.01]" 
                        : "border-stone-200 hover:border-stone-400 bg-stone-50/50"
                    }`}
                  >
                    <label htmlFor="file-image-selector" className="cursor-pointer block">
                      <input 
                        type="file" 
                        id="file-image-selector"
                        multiple 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageSelect}
                      />
                      <UploadCloud className="mx-auto text-[#b89b72] mb-2" size={26} />
                      <p className="text-[11px] font-sans font-medium text-stone-800">
                        Drag and drop product photos here
                      </p>
                      <p className="text-[9px] font-mono text-stone-400 uppercase mt-1">
                        or click to browse local files
                      </p>
                    </label>
                  </div>

                  <div className="flex gap-2 mt-4 items-center">
                    <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider">OR PASTE URL:</span>
                    <input
                      type="text"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="Paste image URL (https://images.unsplash.com/...)"
                      className="flex-1 border-b border-stone-200 focus:border-[#b89b72] py-1 bg-transparent text-xs font-mono outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="px-3.5 py-1 bg-stone-900 text-white hover:bg-[#b89b72] font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer rounded-md shrink-0 flex items-center gap-1"
                    >
                      <PlusCircle size={10} /> Add URL
                    </button>
                  </div>

                  {/* Visual Thumbnails list and primary picker */}
                  {formData.images.length > 0 ? (
                    <div className="mt-4 space-y-2">
                      <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest block">Active Gallery Deck (Tap star to set primary):</span>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 bg-stone-50 p-3.5 border border-stone-200 rounded-xl">
                        {formData.images.map((imgUrl, index) => {
                          const isPrimary = formData.image === imgUrl;
                          return (
                            <div key={index} className="relative aspect-square border border-stone-200 group rounded-md overflow-hidden bg-white shadow-xs">
                              <img src={imgUrl} alt="product draft" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              
                              {/* Primary Crown Label */}
                              <button
                                type="button"
                                onClick={() => handleSetPrimaryImage(imgUrl)}
                                className={`absolute top-1 left-1 p-1 rounded-full ${isPrimary ? "bg-[#b89b72] text-white" : "bg-white/80 hover:bg-white text-stone-400 hover:text-stone-900"} transition-colors`}
                                title={isPrimary ? "Primary Showroom Photo" : "Set as primary"}
                              >
                                <Sparkles size={8} />
                              </button>
                              
                              {/* Remove Thumbnail */}
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                className="absolute top-1 right-1 p-1 bg-stone-900/80 hover:bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Remove image"
                              >
                                <X size={8} />
                              </button>

                              {/* Corner status indicator */}
                              {isPrimary && (
                                <div className="absolute bottom-0 inset-x-0 bg-[#b89b72]/95 text-center text-[7px] font-mono text-white py-0.5">
                                  PRIMARY
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 p-8 border border-dashed border-stone-200 rounded-xl text-center bg-stone-50/50">
                      <Image className="mx-auto text-stone-300 mb-2" size={24} />
                      <p className="text-[10px] text-stone-400 font-sans">No gallery images added yet. Drop files or submit at least one photo above to build your showroom deck.</p>
                    </div>
                  )}
                </div>

                {/* Video Upload & URL Provision Area */}
                <div className="border-t border-stone-100 pt-6">
                  <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                    360° Presentation Showcase Video (Optional)
                  </label>
                  <p className="text-[10px] text-stone-400 font-serif italic mb-3">
                    Drag and drop a 360° high-definition rotational loop of your design, or paste a video URL. Offers clients an exceptional virtual try-on reference.
                  </p>
                  
                  {/* Video Drag and Drop area */}
                  <div 
                    onDragOver={handleDragOverVideo}
                    onDragLeave={handleDragLeaveVideo}
                    onDrop={handleDropVideo}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer mb-4 ${
                      isDraggingVideo 
                        ? "border-[#b89b72] bg-[#b89b72]/5 scale-[1.01]" 
                        : "border-stone-200 hover:border-stone-400 bg-stone-50/50"
                    }`}
                  >
                    <label htmlFor="file-video-selector" className="cursor-pointer block">
                      <input 
                        type="file" 
                        id="file-video-selector"
                        accept="video/*" 
                        className="hidden" 
                        onChange={handleVideoSelect}
                      />
                      <Film className="mx-auto text-[#b89b72] mb-2" size={26} />
                      <p className="text-[11px] font-sans font-medium text-stone-800">
                        Drag & drop a product video file here
                      </p>
                      <p className="text-[9px] font-mono text-stone-400 uppercase mt-1">
                        or click to browse local files (MP4, WebM)
                      </p>
                    </label>
                  </div>

                  <div className="flex gap-2 items-center">
                    <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider">OR PASTE URL:</span>
                    <Video size={12} className="text-[#b89b72] shrink-0" />
                    <input
                      type="text"
                      name="videoUrl"
                      value={formData.videoUrl}
                      onChange={handleInputChange}
                      placeholder="e.g. https://assets.mixkit.co/videos/preview/...mp4"
                      className="flex-1 border-b border-stone-200 focus:border-[#b89b72] py-1 bg-transparent text-xs font-mono outline-none"
                    />
                  </div>

                  {/* Video Live Preview if specified */}
                  {formData.videoUrl.trim() && (
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest block">Active Showcase Loop Preview:</span>
                        <button 
                          type="button" 
                          onClick={() => setFormData(prev => ({ ...prev, videoUrl: "" }))}
                          className="text-[9px] font-mono text-red-500 hover:underline"
                        >
                          Remove Video
                        </button>
                      </div>
                      <div className="relative aspect-video bg-stone-900 border border-stone-250 rounded-xl overflow-hidden shadow-md">
                        <video
                          src={formData.videoUrl}
                          controls
                          muted
                          loop
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div> </div>

              </div>

            {/* Bottom Form Actions */}
            <div className="border-t border-stone-100 pt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setCuratorView("list")}
                className="px-6 py-3 border border-stone-200 text-stone-500 hover:text-stone-950 font-sans text-xs uppercase tracking-wider rounded-xl hover:bg-stone-50 transition-colors cursor-pointer"
              >
                Close Without Saving
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-stone-900 text-white font-serif text-xs tracking-widest uppercase hover:bg-[#b89b72] transition-colors rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
                id="submit-product-form"
              >
                <CheckCircle size={14} />
                {curatorView === "create" ? "Register Creation In Vault" : "Confirm Masterpiece Updates"}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
