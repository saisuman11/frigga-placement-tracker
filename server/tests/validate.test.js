const test=require('node:test'); const assert=require('node:assert');
const {validateApplication,computeStats}=require('../utils/validate');
const store=require('../store');
test('valid application passes',()=>{const {errors,data}=validateApplication({company:'Frigga',role:'Developer',ctc:8});assert.deepEqual(errors,[]);assert.equal(data.company,'Frigga');});
test('missing company/role fails',()=>{const {errors}=validateApplication({});assert.ok(errors.length>=2);});
test('invalid status and ctc fail',()=>{const {errors}=validateApplication({company:'A',role:'B',status:'Nope',ctc:-1});assert.ok(errors.length>=2);});
test('stats counts statuses',()=>{const s=computeStats([{status:'Applied'},{status:'Offer'},{status:'Interview'}]);assert.equal(s.total,3);assert.equal(s.offers,1);assert.equal(s.successRate,33);});
test('in-memory CRUD works',()=>{store._reset();const a=store.create({company:'A',role:'Dev',status:'Applied'});assert.equal(store.list().length,1);store.update(a.id,{company:'A',role:'Dev',status:'Interview'});assert.equal(store.get(a.id).status,'Interview');assert.equal(store.remove(a.id),true);assert.equal(store.list().length,0);});
