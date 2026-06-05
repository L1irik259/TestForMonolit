export class ConsolePrinter {
  print(message: string): void {
    process.stdout.write(message);
  }

  printLine(message: string = ''): void {
    console.log(message);
  }
}
