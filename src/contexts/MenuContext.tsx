import React, { createContext, useContext, useState, ReactNode } from 'react';

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface Dish {
  id: string;
  name: string;
  nameTamil: string;
  description: string;
  descriptionTamil: string;
  category: MealType;
  price?: number;
  isVeg: boolean;
}

interface MenuContextType {
  dishes: Dish[];
  addDish: (dish: Omit<Dish, 'id'>) => void;
  removeDish: (id: string) => void;
  updateDish: (id: string, dish: Partial<Dish>) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

const initialDishes: Dish[] = [
  {
    id: '1',
    name: 'Idli Sambar',
    nameTamil: 'இட்லி சாம்பார்',
    description: 'Steamed rice cakes served with lentil sambar',
    descriptionTamil: 'சாம்பாருடன் பரிமாறப்படும் அவித்த அரிசி கேக்குகள்',
    category: 'breakfast',
    isVeg: true,
  },
  {
    id: '2',
    name: 'Masala Dosa',
    nameTamil: 'மசாலா தோசை',
    description: 'Crispy rice crepe filled with spiced potato filling',
    descriptionTamil: 'மசாலா உருளைக்கிழங்கு நிரப்பப்பட்ட மொறுமொறுப்பான அரிசி தோசை',
    category: 'breakfast',
    isVeg: true,
  },
  {
    id: '3',
    name: 'Meals (Variety Rice)',
    nameTamil: 'சாதம் (வெரைட்டி ரைஸ்)',
    description: 'Traditional South Indian thali with rice, sambar, rasam, curries',
    descriptionTamil: 'அரிசி, சாம்பார், ரசம், கறிகளுடன் பாரம்பரிய தென்னிந்திய தாலி',
    category: 'lunch',
    isVeg: true,
  },
  {
    id: '4',
    name: 'Biryani',
    nameTamil: 'பிரியாணி',
    description: 'Fragrant basmati rice with spices and your choice of protein',
    descriptionTamil: 'மசாலாவுடன் நறுமணமுள்ள பாஸ்மதி அரிசி',
    category: 'lunch',
    isVeg: false,
  },
  {
    id: '5',
    name: 'Chapati with Kurma',
    nameTamil: 'சப்பாத்தி குருமா',
    description: 'Soft wheat flatbread served with vegetable kurma',
    descriptionTamil: 'காய்கறி குருமாவுடன் மென்மையான கோதுமை ரொட்டி',
    category: 'dinner',
    isVeg: true,
  },
  {
    id: '6',
    name: 'Curd Rice',
    nameTamil: 'தயிர் சாதம்',
    description: 'Cooling rice mixed with yogurt and tempered spices',
    descriptionTamil: 'தயிருடன் கலந்த குளிர்ச்சியான சாதம்',
    category: 'dinner',
    isVeg: true,
  },
];

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [dishes, setDishes] = useState<Dish[]>(initialDishes);

  const addDish = (dish: Omit<Dish, 'id'>) => {
    const newDish = {
      ...dish,
      id: Date.now().toString(),
    };
    setDishes([...dishes, newDish]);
  };

  const removeDish = (id: string) => {
    setDishes(dishes.filter(dish => dish.id !== id));
  };

  const updateDish = (id: string, updatedDish: Partial<Dish>) => {
    setDishes(dishes.map(dish => 
      dish.id === id ? { ...dish, ...updatedDish } : dish
    ));
  };

  return (
    <MenuContext.Provider value={{ dishes, addDish, removeDish, updateDish }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
