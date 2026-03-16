import {useState} from "react";
import {type ShoppingItem, CATEGORIES, type Category} from "../interfaces/ShoppingItem";

interface Props {
    item: ShoppingItem;
    onUpdate: (id: number, updated: Partial<ShoppingItem>) => void;
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
}

export default function ShoppingItemCard({item, onUpdate, onDelete, onToggle}: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(item.name);
    const [editQty, setEditQty] = useState(item.quantity);
    const [editCat, setEditCat] = useState<Category>(item.category as Category);

    const handleSave = () => {
        if (!editName.trim()) return;
        onUpdate(item.id, {name: editName.trim(), quantity: editQty, category: editCat});
        setIsEditing(false);
    };

    const categoryColors: Record<string, string> = {
        "Sebze & Meyve": "bg-green-100 text-green-700",
        "Et & Tavuk": "bg-red-100 text-red-700",
        "Süt Ürünleri": "bg-blue-100 text-blue-700",
        "Temel Gıda": "bg-yellow-100 text-yellow-700",
        "Temizlik": "bg-purple-100 text-purple-700",
        "Diğer": "bg-gray-100 text-gray-600",
    };

    return (
        <div
            className={`rounded-2xl border p-4 transition-all duration-200 ${
                item.completed
                    ? "bg-gray-50 border-gray-200 opacity-60"
                    : "bg-white border-amber-100 shadow-sm hover:shadow-md"
            }`}
        >
            {isEditing ? (
                <div className="space-y-3">
                    <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full border border-amber-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                    <div className="flex gap-2">
                        <select
                            value={editCat}
                            onChange={(e) => setEditCat(e.target.value as Category)}
                            className="flex-1 border border-amber-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        <div className="flex items-center gap-1">
                            <button onClick={() => setEditQty(Math.max(1, editQty - 1))}
                                    className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold transition">−
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">{editQty}</span>
                            <button onClick={() => setEditQty(editQty + 1)}
                                    className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold transition">+
                            </button>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={handleSave}
                                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold py-2 rounded-xl transition">
                            ✓ Kaydet
                        </button>
                        <button onClick={() => setIsEditing(false)}
                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-bold py-2 rounded-xl transition">
                            İptal
                        </button>
                    </div>
                </div>
            ) : (
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => onToggle(item.id)}
                        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all ${
                            item.completed
                                ? "bg-amber-400 border-amber-400"
                                : "border-amber-300 hover:border-amber-500"
                        }`}
                    >
                        {item.completed && <span className="text-white text-xs flex items-center justify-center w-full">✓</span>}
                    </button>

                    <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-sm truncate ${item.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                            {item.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[item.category] || "bg-gray-100 text-gray-600"}`}>
                {item.category}
              </span>
                            <span className="text-xs text-gray-400">x{item.quantity}</span>
                        </div>
                    </div>

                    <div className="flex gap-1">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="w-8 h-8 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-600 text-sm transition flex items-center justify-center"
                        >✏️
                        </button>
                        <button
                            onClick={() => onDelete(item.id)}
                            className="w-8 h-8 rounded-xl bg-red-50 hover:bg-red-100 text-red-500 text-sm transition flex items-center justify-center"
                        >🗑️
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
