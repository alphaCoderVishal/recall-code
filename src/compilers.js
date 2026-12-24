export const languages = ["Java", "Python", "C++"];
const flavors = {
  Java: /^openjdk-jdk-(\d+)/,
  Python: /^cpython-3\.(\d+)\./,
  "C++": /^gcc-(\d+)/,
};
export function compilerFor(list, language) {
  const re = flavors[language];
  const supported = list.filter(
    (c) => c.language === language && re.test(c.name),
  );
  const compiler = supported.sort(
    (a, b) => Number(b.name.match(re)[1]) - Number(a.name.match(re)[1]),
  )[0];
  if (!compiler)
    throw Error(
      "The compiler is unavailable. Try another language or retry later.",
    );
  return compiler.name;
}
