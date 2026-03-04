import type { Todo, TodoAction } from "../types/todo.types";

/**
 * Reducer function manages all state transitions
 * based on dispatched actions.
 */
export const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {

  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];

    case "DELETE":
      return state.filter(todo => todo.id !== action.payload);

    case "TOGGLE":
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    
  }
};