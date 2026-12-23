import type {
    AppState,
    AppTab,
    Category,
    CategoryFilterValue,
    CategoryFormValues,
    ChartConfig,
    MenuFormValues,
    MenuItem,
    Order,
    OrderStatus,
    OwnerPeriod,
    PrinterConfig,
    QueueViewMode,
    UserRole,
} from '@/types';

export interface AppReducerState extends AppState {
    isAuthenticated: boolean;
}

export type AppAction =
    | { type: 'LOGIN'; role: UserRole }
    | { type: 'LOGOUT' }
    | { type: 'SWITCH_ROLE'; role: UserRole }
    | { type: 'SET_TAB'; tab: AppTab }
    | { type: 'SET_ORDER_INPUT_MODE'; mode: AppState['orderInputMode'] }
    | { type: 'SET_CASH_CALC_MODE'; mode: AppState['cashCalcMode'] }
    | { type: 'SET_OWNER_PERIOD'; period: OwnerPeriod }
    | { type: 'SET_QUEUE_FILTER'; filter: AppState['queueFilter'] }
    | { type: 'SET_QUEUE_SOURCE_FILTER'; filter: AppState['queueSourceFilter'] }
    | { type: 'SET_QUEUE_VIEW_MODE'; mode: QueueViewMode }
    | { type: 'SET_ACTIVE_KANBAN_COLUMN'; column: AppState['activeKanbanCol'] }
    | { type: 'SET_ONSITE_CATEGORY_FILTER'; filter: CategoryFilterValue }
    | { type: 'SET_MENU_CRUD_FILTER'; filter: CategoryFilterValue }
    | { type: 'SET_ONSITE_CART_ITEM'; menuId: string; quantity: number }
    | { type: 'INCREMENT_ONSITE_CART_ITEM'; menuId: string; amount?: number }
    | { type: 'DECREMENT_ONSITE_CART_ITEM'; menuId: string; amount?: number }
    | { type: 'LOAD_ORDER_INTO_ONSITE_CART'; orderId: string }
    | { type: 'CLEAR_ONSITE_CART' }
    | { type: 'SET_LAST_EXTRACTED_PAYLOAD'; payload: AppState['lastExtractedPayload'] }
    | {
          type: 'TOGGLE_CHART_CONFIG';
          section: keyof ChartConfig;
          key: string;
      }
    | { type: 'UPDATE_RECEIPT_SETTINGS'; settings: Partial<PrinterConfig> }
    | { type: 'REORDER_RECEIPT_BLOCK'; fromIndex: number; toIndex: number }
    | { type: 'SET_DRAGGED_RECEIPT_BLOCK'; index: number | null }
    | { type: 'RESET_RECEIPT_SETTINGS' }
    | { type: 'SET_PAGE'; key: keyof AppState['pagination']; page: number }
    | { type: 'SET_PAGE_SIZE'; key: keyof AppState['pagination']; pageSize: number }
    | { type: 'SAVE_CATEGORY'; values: CategoryFormValues }
    | { type: 'DELETE_CATEGORY'; categoryId: string }
    | { type: 'SAVE_MENU_ITEM'; values: MenuFormValues }
    | { type: 'DELETE_MENU_ITEM'; menuId: string }
    | { type: 'TOGGLE_MENU_AVAILABILITY'; menuId: string }
    | {
          type: 'CREATE_ORDER';
          order: Omit<Order, 'id' | 'updatedAt' | 'revisionCount'> &
              Partial<Pick<Order, 'updatedAt' | 'revisionCount'>>;
          updatedAt?: string;
          auditMessage?: string;
      }
    | {
          type: 'REVISE_ORDER';
          orderId: string;
          changes: Partial<Order>;
          updatedAt?: string;
          auditMessage?: string;
      }
    | { type: 'CANCEL_ORDER'; orderId: string; updatedAt: string }
    | { type: 'DELETE_ORDER'; orderId: string; updatedAt: string }
    | {
          type: 'SET_ORDER_STATUS';
          orderId: string;
          status: OrderStatus;
          updatedAt: string;
          auditMessage?: string;
      }
    | {
          type: 'MARK_ORDER_PAID';
          orderId: string;
          paymentMethod: Order['paymentMethod'];
          updatedAt: string;
          auditMessage?: string;
      }
    | { type: 'SET_ORDERS'; orders: Order[] }
    | { type: 'SET_MENUS'; menuItems: MenuItem[] }
    | { type: 'SET_CATEGORIES'; categories: Category[] }
    | { type: 'SET_RECEIPT_SETTINGS'; settings: PrinterConfig }
    | { type: 'PREPEND_AUDIT_LOG'; message: string };
