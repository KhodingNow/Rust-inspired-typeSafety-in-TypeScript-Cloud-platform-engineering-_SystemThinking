// OWNERSHIP PATTERN (Move Semantics)

// Shows runtime Error - (Use after move)

// DEMO 4: Ownership patterns - PREVENTS use after move

class Owned<T> {
    private value: T | null;
    private moved: boolean = false;

    constructor(value: T) {
        this.value = value;
    }

    take(): T {
        if (this.moved) {
            throw new Error(' SECURITY VIOLATION: Value already moved');
        }
        this.moved = true;
        const val = this.value!;
        this.value = null;
        return val;
    }

    peek(): T null {
        return this.moved ? null : this.value;
    }
}

