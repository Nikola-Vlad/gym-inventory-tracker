export interface StockItem {
    title: string;
    id: number;
    quality?: Quality;
    quantity: number;
    category: Category;
    minQuantity: number;
    price: number;

    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;

    size?: Size;
    color?: Color;
}

export type Quality = 'Good' | 'Needs repair' | 'Broken';
export type Category = 'Equipment' | 'Apparel' | 'Nutrition';
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type Color = 'Black' | 'Green' | 'White' | 'Purple' | 'Yellow';
