---
title: "Arrays"
description: "Mastering fundamental data structures"
tags: ["DSA","Basics"]
subcategory: ""
lastUpdated: "2026-03-24"
---


# Arrays

An array is a linear data structure that stores elements of the same type in contiguous memory locations.

## Key Concepts
- **Index-based access:** O(1)
- **Search (Unsorted):** O(n)
- **Search (Sorted):** O(log n)

Updated by subagent.
- **Insertion/Deletion (at end):** O(1)
- **Insertion/Deletion (at start/middle):** O(n)

## Code Example

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> arr = {1, 2, 3, 4, 5};
    std::cout << "First Element: " << arr[0] << std::endl;
    return 0;
}
```

## Common Interview Questions
1. Reverse an array
2. Find the maximum/minimum in an array
3. Rotate an array by K positions
4. Find duplicates in an array
