export interface ProductoSuper {
  id: number;
  name: string;
  price: number;
  selected: boolean;
}

export interface SupermercadoState {
  items: ProductoSuper[];
  lastPhotoPath: string;
  lastNotification: string;
}

const initialState: SupermercadoState = {
  items: [
    { id: 1, name: "Leche Entera 1L", price: 28, selected: false },
    { id: 2, name: "Pan de Caja Integral", price: 42, selected: false },
    { id: 3, name: "Manzana Roja (1 kg)", price: 36, selected: false },
    { id: 4, name: "Arroz Blanco (1 kg)", price: 26, selected: false }
  ],
  lastPhotoPath: "",
  lastNotification: ""
};

export const TOGGLE_ITEM = "TOGGLE_ITEM";
export const SET_PHOTO = "SET_PHOTO";
export const SET_NOTIFICATION = "SET_NOTIFICATION";

export function toggleItemAction(id: number) {
  return { type: TOGGLE_ITEM, payload: id };
}

export function setPhotoAction(photoPath: string) {
  return { type: SET_PHOTO, payload: photoPath };
}

export function setNotificationAction(message: string) {
  return { type: SET_NOTIFICATION, payload: message };
}

export function supermercadoReducer(
  state: SupermercadoState = initialState,
  action: { type: string; payload?: any }
): SupermercadoState {
  switch (action.type) {
    case TOGGLE_ITEM:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload ? { ...item, selected: !item.selected } : item
        )
      };
    case SET_PHOTO:
      return {
        ...state,
        lastPhotoPath: action.payload || ""
      };
    case SET_NOTIFICATION:
      return {
        ...state,
        lastNotification: action.payload || ""
      };
    default:
      return state;
  }
}

export function createSuperStore(
  reducer = supermercadoReducer,
  preloadedState = initialState
) {
  let currentState = preloadedState;
  const listeners: Array<() => void> = [];

  return {
    getState: () => currentState,
    dispatch: (action: { type: string; payload?: any }) => {
      currentState = reducer(currentState, action);
      listeners.forEach((listener) => listener());
      return action;
    },
    subscribe: (listener: () => void) => {
      listeners.push(listener);
      return () => {
        const idx = listeners.indexOf(listener);
        if (idx >= 0) listeners.splice(idx, 1);
      };
    }
  };
}

export const store = createSuperStore();
