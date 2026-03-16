import type {ShoppingItem} from "../interfaces/ShoppingItem";
import ShoppingItemCard from "./ShoppingItemCard";

interface Props {
    items: ShoppingItem[];
    onUpdate: (id: number, updated: Partial<ShoppingItem>) => void;
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
}

export default function ShoppingList({items, onUpdate, onDelete, onToggle}: Props) {
    if (items.length === 0) {
        return (
            <div className="text-center py-16 text-amber-300">
                <div className="text-6xl mb-4">🛍️</div>
                <p className="text-lg font-medium">Liste boş!</p>
                <p className="text-sm mt-1">Yukarıdan ürün ekleyerek başlayabilirsin.</p>
            </div>
        );
    }

    const active = items.filter((i) => !i.completed);
    const done = items.filter((i) => i.completed);

    return (
        <div className="space-y-6">
            {active.length > 0 && (
                <div>
                    <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-3">
                        Alınacaklar ({active.length})
                    </h3>
                    <div className="space-y-2">
                        {active.map((item) => (
                            <ShoppingItemCard
                                key={item.id}
                                item={item}
                                onUpdate={onUpdate}
                                onDelete={onDelete}
                                onToggle={onToggle}
                            />
                        ))}
                    </div>
                </div>
            )}

            {done.length > 0 && (
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                        Alındı ({done.length})
                    </h3>
                    <div className="space-y-2">
                        {done.map((item) => (
                            <ShoppingItemCard
                                key={item.id}
                                item={item}
                                onUpdate={onUpdate}
                                onDelete={onDelete}
                                onToggle={onToggle}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
