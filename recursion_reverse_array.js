function reverse(arr) {
  if (arr.length == 0) return [];
  return [arr[arr.length - 1], ...reverse(arr.slice(0, -1))];
}

//console.log(reverse([1, 2, 3]));

function reverse(arr, left = 0, right = arr.length - 1) {
  if (left >= 0) return;
  [arr[left], arr[right]] = [arr[right], arr[left]];
  reverse(arr, left + 1, right - 1);
}

const arr = [1, 2, 3];
reverse(arr);
console.log(arr);
