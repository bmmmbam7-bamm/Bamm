/**
 * @fileOverview Authoritative Recon Asset Logic.
 * Implements the abstract inheritance pattern for Intelligence Products based on Chapter 14 documentation.
 */

export abstract class ReconAsset {
  code: string;
  description: string;
  price: number; // Cost in compute credits

  constructor(code: string, description: string, price: number) {
    this.code = code;
    this.description = description;
    this.price = price;
  }

  // Abstract property equivalent: Read-only validation
  abstract get isValid(): boolean;

  // Abstract method: Forces subclasses to implement display formatting
  abstract getDisplayText(sep: string): string;
}

/**
 * Concrete implementation for siphoned Algorithms (Virtual Products)
 */
export class AlgorithmAsset extends ReconAsset {
  version: string;

  constructor(code: string, description: string, price: number, version: string) {
    super(code, description, price);
    this.version = version;
  }

  get isValid(): boolean {
    return this.code.length > 0 && this.version.startsWith('v');
  }

  getDisplayText(sep: string): string {
    return `${this.code}${sep}${this.description} (${this.version})${sep}COMPUTE: ${this.price.toFixed(2)}`;
  }
}

/**
 * Concrete implementation for Hardware Assets (Physical Products)
 */
export class HardwareAsset extends ReconAsset {
  manufacturer: string;

  constructor(code: string, description: string, price: number, manufacturer: string) {
    super(code, description, price);
    this.manufacturer = manufacturer;
  }

  get isValid(): boolean {
    return this.code.length > 0 && this.manufacturer !== '';
  }

  getDisplayText(sep: string): string {
    return `${this.code}${sep}${this.description} [${this.manufacturer}]${sep}COST: ${this.price.toFixed(2)}`;
  }
}

export const AUTHORITATIVE_ASSETS: ReconAsset[] = [
  new AlgorithmAsset("ALG-77", "Firebase Siphon Engine", 12500, "v15.2"),
  new HardwareAsset("HW-Q1", "IBM Condor Qubit Node", 98000, "IBM Quantum"),
  new AlgorithmAsset("ALG-99", "Post-Quantum Hardening Vector", 5500, "v4.0-STABLE"),
];
