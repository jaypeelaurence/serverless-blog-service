const generateRandomNumber = async (max = 99999999): Promise<number> => {
  return Math.floor(Math.random() * max);
};

export default generateRandomNumber;
