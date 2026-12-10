import {
  createSuperStore,
  toggleItemAction,
  setPhotoAction,
  setNotificationAction
} from "../store/supermercado-store";

describe("Supermercado Redux Store", () => {
  it("debe alternar la selección de un producto del supermercado", () => {
    const testStore = createSuperStore();
    expect(testStore.getState().items[0].selected).toBe(false);

    testStore.dispatch(toggleItemAction(1));
    expect(testStore.getState().items[0].selected).toBe(true);

    testStore.dispatch(toggleItemAction(1));
    expect(testStore.getState().items[0].selected).toBe(false);
  });

  it("debe guardar la ruta de la foto del producto", () => {
    const testStore = createSuperStore();
    testStore.dispatch(setPhotoAction("/sdcard/leche.jpg"));
    expect(testStore.getState().lastPhotoPath).toBe("/sdcard/leche.jpg");
  });

  it("debe guardar el mensaje de notificación", () => {
    const testStore = createSuperStore();
    testStore.dispatch(setNotificationAction("2x1 en lácteos"));
    expect(testStore.getState().lastNotification).toBe("2x1 en lácteos");
  });
});
