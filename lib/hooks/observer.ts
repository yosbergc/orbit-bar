type Listener = () => void

class OrbitObserver {
    listenerList: Listener[]

    constructor() {
        this.listenerList = []
    }

    addListener(listener: Listener): () => void {
        this.listenerList.push(listener)

        return () => {
            this.listenerList = this.listenerList.filter((listenerInList => listenerInList !== listener))
        }
    }

    show(): void {
        this.listenerList.forEach(listener => listener())
    }
}

export const orbitObserverInstance = new OrbitObserver()
