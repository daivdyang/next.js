import { useState, useEffect } from "react"

type TestType = { name: string, count: number }

export const useTest = () => {
    // initial value set directly (also rendered on the server) instead of in an effect
    const [state, setState] = useState<TestType>({ name: 'qoo', count: 1 });
    console.log('render useTest', state.name);

    useEffect(() => {
        console.log('exec useTest effect', state);

        return () => {
            console.log('clean up', state)
        }
    }, [state])

    function addCount() {
        setState((state) => ({ ...state, count: state.count + 1 }))
    }
    return {
        state,
        addCount,
    }
}