import type { Category, CategoryFormValues, MenuFormValues, MenuItem } from '@/types';
import { generateNextCategoryId, generateNextMenuId } from '@/utils/oderCalculations';
import type { AppAction, AppReducerState } from '../actions';

function saveCategory(categories: Category[], values: CategoryFormValues): Category[] {
    if (values.id) {
        return categories.map((category) =>
            category.id === values.id
                ? { ...category, name: values.name, icon: values.icon, color: values.color }
                : category
        );
    }
    return [
        ...categories,
        { id: generateNextCategoryId(categories.length), name: values.name, icon: values.icon, color: values.color },
    ];
}

function saveMenuItem(menuItems: MenuItem[], values: MenuFormValues): MenuItem[] {
    if (values.id) {
        return menuItems.map((item) =>
            item.id === values.id
                ? {
                      ...item,
                      ...values,
                      id: item.id,
                      internal: item.internal,
                      sateQty: item.sateQty,
                      lontongQty: item.lontongQty,
                  }
                : item
        );
    }
    return [
        ...menuItems,
        {
            ...values,
            id: generateNextMenuId(menuItems),
            available: values.available,
            internal: false,
        },
    ];
}

export function catalogReducer(
    state: AppReducerState,
    action: AppAction
): AppReducerState | null {
    switch (action.type) {
        case 'SET_MENUS':
            return { ...state, menuItems: action.menuItems };

        case 'SET_CATEGORIES':
            return { ...state, categories: action.categories };

        case 'SAVE_CATEGORY': {
            const prevCategory = action.values.id
                ? state.categories.find((c) => c.id === action.values.id)
                : undefined;
            const categories = saveCategory(state.categories, action.values);
            const menuItems = prevCategory
                ? state.menuItems.map((item) =>
                      item.category === prevCategory.name
                          ? { ...item, category: action.values.name }
                          : item
                  )
                : state.menuItems;
            return { ...state, categories, menuItems };
        }

        case 'DELETE_CATEGORY': {
            const targetCategory = state.categories.find((c) => c.id === action.categoryId);
            const categories = state.categories.filter((c) => c.id !== action.categoryId);
            const menuItems = targetCategory
                ? state.menuItems.map((item) =>
                      item.category === targetCategory.name
                          ? { ...item, category: 'Lainnya' }
                          : item
                  )
                : state.menuItems;
            return {
                ...state,
                categories,
                menuItems,
                onsiteCatFilter:
                    state.onsiteCatFilter === action.categoryId ? 'ALL' : state.onsiteCatFilter,
                menuCrudFilter:
                    state.menuCrudFilter === action.categoryId ? 'ALL' : state.menuCrudFilter,
            };
        }

        case 'SAVE_MENU_ITEM':
            return { ...state, menuItems: saveMenuItem(state.menuItems, action.values) };

        case 'DELETE_MENU_ITEM': {
            const nextCart = { ...state.onsiteCart };
            delete nextCart[action.menuId];
            return {
                ...state,
                menuItems: state.menuItems.filter((item) => item.id !== action.menuId),
                onsiteCart: nextCart,
            };
        }

        case 'TOGGLE_MENU_AVAILABILITY':
            return {
                ...state,
                menuItems: state.menuItems.map((item) =>
                    item.id === action.menuId ? { ...item, available: !item.available } : item
                ),
            };

        default:
            return null;
    }
}
