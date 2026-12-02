const reviewCountElement = document.querySelector("#review-count");

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

reviewCount += 1;

localStorage.setItem("reviewCount", reviewCount);
reviewCountElement.textContent = reviewCount;