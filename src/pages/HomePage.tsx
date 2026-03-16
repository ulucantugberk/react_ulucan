import {useState} from "react";
import AddItemForm from "../components/AddItemForm";
import ShoppingList from "../components/ShoppingList";
import type {ShoppingItem} from "../interfaces/ShoppingItem";

export default function HomePage() {
    const [items, setItems] = useState<ShoppingItem[]>([
        {id: 1, name: "Domates", quantity: 3, category: "Sebze & Meyve", completed: false},
        {id: 2, name: "Yoğurt", quantity: 2, category: "Süt Ürünleri", completed: false},
        {id: 3, name: "Tavuk Göğsü", quantity: 1, category: "Et & Tavuk", completed: true},
    ]);

    const [nextId, setNextId] = useState(4);
    const [filter, setFilter] = useState<"tümü" | "bekliyor" | "alındı">("tümü");

    const handleAdd = (item: Omit<ShoppingItem, "id" | "completed">) => {
        setItems((prev) => [...prev, {...item, id: nextId, completed: false}]);
        setNextId((n) => n + 1);
    };

    const handleUpdate = (id: number, updated: Partial<ShoppingItem>) => {
        setItems((prev) => prev.map((i) => (i.id === id ? {...i, ...updated} : i)));
    };

    const handleDelete = (id: number) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
    };

    const handleToggle = (id: number) => {
        setItems((prev) =>
            prev.map((i) => (i.id === id ? {...i, completed: !i.completed} : i))
        );
    };

    const handleClearCompleted = () => {
        setItems((prev) => prev.filter((i) => !i.completed));
    };

    const filteredItems = items.filter((i) => {
        if (filter === "bekliyor") return !i.completed;
        if (filter === "alındı") return i.completed;
        return true;
    });

    const completedCount = items.filter((i) => i.completed).length;
    const progress = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

    return (
        <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-yellow-50">
            <div className="max-w-lg mx-auto px-4 py-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-black text-amber-800 tracking-tight">
                        🛒 Alışveriş<br/>
                        <span className="text-amber-500">Listem</span>
                    </h1>
                    <p className="text-amber-400 text-sm mt-2 font-medium">
                        {items.length} ürün · {completedCount} alındı
                    </p>

                    {/* Progress bar */}
                    {items.length > 0 && (
                        <div className="mt-4 bg-amber-100 rounded-full h-2.5 overflow-hidden">
                            <div
                                className="bg-amber-400 h-full rounded-full transition-all duration-500"
                                style={{width: `${progress}%`}}
                            />
                        </div>
                    )}
                </div>

                {/* Add Form */}
                <AddItemForm onAdd={handleAdd}/>

                {/* Filter tabs */}
                <div className="flex gap-2 mb-4">
                    {(["tümü", "bekliyor", "alındı"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition ${
                                filter === f
                                    ? "bg-amber-500 text-white shadow-sm"
                                    : "bg-white text-amber-600 border border-amber-200 hover:bg-amber-50"
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* List */}
                <ShoppingList
                    items={filteredItems}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                />

                {/* Clear completed */}
                {completedCount > 0 && (
                    <button
                        onClick={handleClearCompleted}
                        className="mt-6 w-full py-2.5 rounded-xl border border-red-200 text-red-400 hover:bg-red-50 text-sm font-semibold transition"
                    >
                        🗑️ Alınanları temizle ({completedCount})
                    </button>
                )}
            </div>
        </div>
    );
}
