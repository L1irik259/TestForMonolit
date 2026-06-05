import * as readline from 'readline';

export class InputReader {
  private readonly rl: readline.Interface;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  async readLine(prompt: string): Promise<string> {
    return new Promise<string>((resolve) => {
      this.rl.question(prompt, (answer: string) => {
        resolve(answer);
      });
    });
  }

  close(): void {
    this.rl.close();
  }
}
