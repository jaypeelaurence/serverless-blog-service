export default function enumToArray(ennum: any, ennum2 = null) {
  let result = Object.entries(ennum)
    .filter((e) => isNaN(e[1] as any))
    .map((e) => e[1]);

  if (ennum2)
    result = result.concat(
      Object.entries(ennum2)
        .filter((e) => isNaN(e[1] as any))
        .map((e) => e[1]),
    );

  return result;
}
