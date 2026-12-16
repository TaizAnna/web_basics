const rows = [9, 15, 21, 27, 29, 29, 27, 21, 15, 9];

for (let i = 0; i < rows.length; i++) {
  let line = '';
  for (let j = 0; j < rows[i]; j++) {
    line += '*';
  }
  console.log(line);
}