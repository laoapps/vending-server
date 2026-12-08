import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';

@Injectable({
  providedIn: 'root'
})
export class IonicstorageService {
  dbStorage?:Storage;
  constructor(private storage: Storage ) { 
    this.init()
  }
  async init() {
    // If using, define drivers here: await this.storage.defineDriver(/*...*/);
    const storage = await this.storage.create();
    this.dbStorage = storage;
  }
  async set(k:string,v:any,dbname=''){
    try {
      return await this.dbStorage?.set(dbname+k,JSON.stringify({v,d:new Date()}));
    } catch (error) {
      const msg = String((error as any)?.message || error || '');
      if (/quota/i.test(msg)) {
        try { await this.dbStorage?.remove(dbname+k); } catch {}
      }
      return null;
    }
  }


  setWithdate(k:string,v:any,d:Date){
    return this.dbStorage?.set(k,JSON.stringify({v,d}));
  }

  get(k:string,dbname=''){
    return this.dbStorage?.get(dbname+k);
  }
  async sharding(k:string,v:any,dbname=''){
    let x =await this.dbStorage?.get(dbname+k);
    if(!Array.isArray(x))x=[];
    x.push({v,d:new Date()});
    return this.dbStorage?.set(dbname+k,JSON.stringify(x));
  }
  async showShards(k:string,dbname=''){
    const s= await this.dbStorage?.get(dbname+k);
    if(!Array.isArray(s))return [];
    return s;
  }
  async getShard(k:string,dbname=''){
    const s= await this.dbStorage?.get(dbname+k);
    if(!Array.isArray(s))return [];
    return s[0];
  }

  keys(){
    return this.dbStorage?.keys();
  }
  remove(k:string,dbname=''){
    return this.dbStorage?.remove(dbname+k);
  }
  clear(){
    return this.dbStorage?.clear();
  }
}
