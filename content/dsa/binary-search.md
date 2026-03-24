---
title: "Binary Search"
description: "Efficiently finding an element in a sorted array"
tags: ["DSA", "Searching"]
lastUpdated: "2026-03-24"
---

# Binary Search

Binary Search is an efficient algorithm for searching in a sorted list by repeatedly dividing the search interval in half.

## Principle
Binary search works by comparing the target value to the middle element of the array. If they are not equal, the half in which the target cannot lie is eliminated and the search continues on the remaining half.

## Step-by-Step
1. Set `low = 0`, `high = n - 1`.
2. While `low <= high`:
    - Calculate `mid = low + (high - low) / 2`
    - If `arr[mid] == target`, return `mid`
    - If `target < arr[mid]`, set `high = mid - 1`
    - If `target > arr[mid]`, set `low = mid + 1`
3. Return -1 if not found.

## Implementation

```cpp
int binarySearch(int arr[], int low, int high, int x) {
    while (low <= high) {
        int mid = low + (high - low) / 2;

        if (arr[mid] == x)
            return mid;

        if (arr[mid] < x)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1;
}
```

## Complexity
- **Time Complexity:** O(log n)
- **Space Complexity:** O(1) for iterative approach, O(log n) for recursive (stack space).
