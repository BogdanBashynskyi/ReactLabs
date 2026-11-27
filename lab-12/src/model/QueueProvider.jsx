import { useState } from 'react'
import { createStore } from 'zustand/vanilla'
import { loadOrders } from '../data/orders.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { QueueStoreContext } from './queueContext.js'
import { createHistory, withUndo } from './withUndo.js'

/**
 * §4.5. Провайдер черги: компонент, який зберігає стан черги в useReducer
 * з withUndo(queueReducer), як зараз App, і передає його через
 * QueueContext і QueueDispatchContext компонентам, отриманим як children.
 *
 * Поки що кидає помилку. Вимоги — у тестах tests/QueueProvider.test.jsx.
 */
const undoableQueue = withUndo(queueReducer)

function createQueueStore() {
  return createStore((set) => ({
    history: createHistory(createInitialState(loadOrders())),
    dispatch(action) {
      set((state) => {
        const history = undoableQueue(state.history, action)
        return history === state.history ? state : { history }
      })
    },
  }))
}

export default function QueueProvider({ children }) {
  const [store] = useState(() => createQueueStore())

  return <QueueStoreContext value={store}>{children}</QueueStoreContext>
}
