import type { StockItem, Quality, Category } from './equipment.js';

const barbell: StockItem = {
    title: 'Barbell',
    id: 1,
    quality: 'Good', 
    quantity: 21,
    category: 'Equipment',
    minQuantity: 20,
    price: 36.45,
};

const treadmill: StockItem = {
    title: 'Treadmill',
    id: 2,
    quality: 'Broken',
    quantity: 5,
    category: 'Equipment',
    minQuantity: 3,
    price: 400.00,
}

const kettlebell: StockItem = {
    title: 'Kettlebell',
    id: 3,
    quality: 'Good',
    quantity: 6,
    category: 'Equipment',
    minQuantity: 5,
    price: 81.00,
}

const gymTankTop: StockItem = {
    title: 'Stringer tank top',
    id: 4,
    quantity: 10,
    category: 'Apparel',
    minQuantity: 20,
    price: 35.00,

    size: 'XL',
    color: 'Black',
}

const proteinBar: StockItem = {
    title: 'Beast mode bar',
    id: 5,
    quantity: 1,
    category: 'Nutrition',
    minQuantity: 10,
    price: 2.40,

    calories: 204,
    protein: 30,
    carbs: 12,
    fat: 4,
}

const stock: StockItem[] = [barbell,kettlebell,proteinBar,treadmill,gymTankTop];


const addStock = (equipment: StockItem): StockItem[] => {
    stock.push(equipment);
    return stock;
}

const filterByQuality = (quality: Quality): StockItem[] => {
    return stock.filter(item => item.quality === quality);
}

const filterByCategory = (category: Category): StockItem[] => {
    return stock.filter(item => item.category === category)
}

const lowStockFilter = (): StockItem[] => {
    return stock.filter(item => item.quantity <= item.minQuantity);
}

const lowStockAlert = (): void => {
    const lowStock = lowStockFilter();

    if(lowStock.length === 0) {
        console.log('All stock levels are fine.');
    } else {
        lowStock.forEach(item => {
            console.log(`Low stock: ${item.title} (${item.quantity}/min ${item.minQuantity})`);
        })
    }
}

const findItemById = (id: number): StockItem | undefined => {
    return stock.find(item => item.id === id);
}

const findItemByTitle = (title: string): StockItem | undefined => {
    return stock.find(item => item.title === title);
}

const updateQuantity = (id: number, newQuantity: number): void => {
   const item = findItemById(id);

   if(item === undefined) {
    console.log('Item not found!');
    return;
   }

   if(newQuantity < 0) {
    console.log('Invalid quantity: must be 0 or more!');
    return;
   }

   item.quantity = newQuantity;
   console.log(`${item.title}'s quantity has been updated to ${newQuantity}!`);
}

const removeItem = (id: number): void => {
    const index = stock.findIndex(item => item.id === id);

    if(index === -1) {
        console.log('No item found!');
        return;
    }
    const itemBeingRemoved = stock[index];

    stock.splice(index,1);
    console.log(`Item: ${itemBeingRemoved?.title} has been removed.`);
}

const sortByQuantity = (): StockItem[] => {
    const stockCopy = [...stock];

    return stockCopy.sort((a,b) => a.quantity - b.quantity)
}

const totalStockValue = (): number => {
    const totalSum = stock.reduce((acc,item) => acc + (item.price * item.quantity), 0)
    return Number(totalSum.toFixed(2));
}



// console.log(addEquipment(gymTankTop));
// console.log(lowStockFilter());
// console.log(findItemById(3)?.title);
// updateQuantity(5, 99);
// lowStockAlert();
// removeItem();
// console.log(totalStockValue())
// console.log(filterByCategory('Nutrition'));
console.log(findItemByTitle('Barbell'))
