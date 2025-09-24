const getData = (isFail) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (isFail) {
            reject ("Tải thất bại!");
        } else {
            resolve("Tải thành công!");
        }
    }, 2000);
  });
};

async function main() {
    try {
    const result = await getData(true);
    console.log(result);
  } catch (error) {
    console.error(error);
  }
 
}

main();
