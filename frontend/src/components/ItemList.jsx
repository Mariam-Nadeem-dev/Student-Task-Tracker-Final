
import ItemCard from "./ItemCard";

function ItemList({ items, onEdit, onDelete, onToggle }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks found</h3>
        <p>Add a new task or change your filters.</p>
      </div>
    );
  }

  return (
    <section className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </section>
  );
}

export default ItemList;
