/* // src/redux/hooks.ts
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";

// Hook pour le dispatch avec TS
export const useAppDispatch: () => AppDispatch = useDispatch;

// Hook pour accéder au state avec TS
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
 */

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <TSelected>(selector: (state: RootState) => TSelected) =>
  useSelector(selector);
