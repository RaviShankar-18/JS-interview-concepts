// creating the promise
const isDataFetched = new Promise((resolve, reject) => {
  const dataReceived = false;
  if (dataReceived) {
    resolve("Data fetched successfully!");
  } else {
    reject("Failed to fetch data");
  }
});

// console.log(isDataFetched);
// Handling the promise
isDataFetched
  .then((data) => console.log(data))
  .catch((error) =>
    console.log(`error occured while fetching the data ${error}`)
  );
