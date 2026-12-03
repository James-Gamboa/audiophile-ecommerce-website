
import { products } from "../_lib/productsData";
import { Product } from "../../lib/type";

function pickThreeUnique(arr: Product[]) {
    let result = [];
    let shuffled = arr.slice(); 
  
    for (let i = shuffled.length - 1; i > 0; i--) {
      let j = Math.floor(randomFloat() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  
    result = shuffled.slice(0, 3);
    return result;
  }

export function useAlsoLikeProducts(): Product[] {
    const arrData = products.filter(item => item.sharedImageData)
    return pickThreeUnique(arrData)
}

/** Uniform float in [0, 1) backed by the Web Crypto API. */
function randomFloat(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
}
