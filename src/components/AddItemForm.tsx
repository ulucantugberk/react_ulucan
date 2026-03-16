import {useState} from "react";
import {type ShoppingItem, CATEGORIES, type Category} from "../interfaces/ShoppingItem";

interface Props {
    onAdd: (item: Omit<ShoppingItem, "id" | "completed">) => void;
}

export default function AddItemForm({onAdd}: Props) {
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [category, setCategory] = useState<Category>("Diğer");
    const [error, setError] = useState("");

    const handleSubmit = () => {
        if (!name.trim()) {
            setError("Ürün adı boş bırakılamaz.");
            return;
        }
        onAdd({name: name.trim(), quantity, category});
        setName("");
        setQuantity(1);
        setCategory("Diğer");
        setError("");
    };

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8 border border-amber-100">
            <h2 className="text-xl font-bold text-amber-800 mb-4 flex items-center gap-2">
                <span>🛒</span> Yeni Ürün Ekle
            </h2>

            {error && (
                <p className="text-red-500 text-sm mb-3 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <input
                    type="text"
                    placeholder="Ürün adı..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    className="sm:col-span-1 border border-amber-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-amber-50 placeholder-amber-300"
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="border border-amber-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-amber-50 text-amber-800"
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-9 h-9 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold text-lg transition"
                    >−
                    </button>
                    <span className="w-8 text-center font-semibold text-amber-800">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-9 h-9 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold text-lg transition"
                    >+
                    </button>
                </div>
            </div>

            <button
                onClick={handleSubmit}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 rounded-xl transition shadow-sm hover:shadow-md active:scale-95"
            >
                + Listeye Ekle
            </button>
        </div>
    );
}
