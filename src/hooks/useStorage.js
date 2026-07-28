import { useState, useCallback } from "react";
import { storage } from "@/services/storage";
import { generateId } from "@/lib/utils";
import { toast } from "sonner";

export function useStorage(key) {
  const storageModule = storage[key];

  const [data, setData] = useState(() => {
    if (storageModule.getAll) return storageModule.getAll();
    if (storageModule.get) return storageModule.get();
    return null;
  });

  const refresh = useCallback(() => {
    if (storageModule.getAll) setData(storageModule.getAll());
    else if (storageModule.get) setData(storageModule.get());
  }, [storageModule]);

  const create = useCallback((item) => {
    const newItem = { ...item, id: generateId() };
    storageModule.create(newItem);
    refresh();
    return newItem;
  }, [storageModule, refresh]);

  const update = useCallback((id, updates) => {
    storageModule.update(id, updates);
    refresh();
  }, [storageModule, refresh]);

  const remove = useCallback((id) => {
    storageModule.delete(id);
    refresh();
  }, [storageModule, refresh]);

  const save = useCallback((newData) => {
    if (storageModule.set) {
      storageModule.set(newData);
      setData(newData);
    }
  }, [storageModule]);

  return { data, refresh, create, update, remove, save };
}
