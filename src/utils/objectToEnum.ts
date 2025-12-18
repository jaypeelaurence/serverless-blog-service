export default function objectToEnum<T extends Record<string, string>>(obj: T) {
  return Object.freeze({ ...obj });
}
