const { describe, test, expect } = require('@jest/globals');
const { HashMap, hash } = require('/src/hashmap.js');


describe('Hash Map Tests', () => {
    test('Hashing Function', () => {
        expect(hash(510874)).toBe(510874);
        expect(Number.isInteger(hash('Bob'))).toBe(true);
        expect(Number.isInteger(hash(true))).toBe(true);
    });
    test('Unhashable Types', () => {
       expect(() => hash([1,2,3])).toThrow(TypeError);
       expect(() => hash({'orange':7,'banana':9})).toThrow(TypeError);
       expect(() => hash(null)).toThrow(TypeError);
    });
    test('Set and Has Test', () => {
        const hm = new HashMap();
        hm.set('name', 'Bob');
        expect(hm.has('name'));
    });
    test('Set and Get Test', () => {
        const hm = new HashMap();
        hm.set('cheese', 'good');
        hm.set('cottage cheese', 'bad');
        expect(hm.get('cheese')).toBe('good');
        expect(hm.get('cottage cheese')).toBe('bad');
    });
    test('Set and Get with Collisions', () => {
        const hm = new HashMap();
        hm.set('fire', 'hot');
        hm.set(hash('fire'), 'warm');
        expect(hm.get('fire')).toBe('hot');
        expect(hm.get(hash('fire'))).toBe('warm');
        expect(hm.length()).toBe(2);
    });
    test('Update Value Test', () => {
        const hm = new HashMap();
        hm.set('fav', 'vanilla');
        hm.set('fav', 'strawberry');
        hm.set('fav', 'chocolate');
        expect(hm.get('fav')).toBe('chocolate');
        expect(hm.length()).toBe(1);
    });
    test('Remove Test', () => {
        const hm = new HashMap();
        hm.set('apples', 3);
        hm.set('bananas', 2);
        hm.set('carrots', 5);
        expect(hm.remove('bananas')).toBe(true);
        expect(hm.has('bananas')).toBe(false);
        expect(hm.length()).toBe(2);
    });
    test('Clear Test', () => {
        const hm = new HashMap();
        hm.set('apples', 3);
        hm.set('bananas', 2);
        hm.set('carrots', 5);
        hm.clear();
        expect(hm.has('carrots')).toBe(false);
        expect(hm.length()).toBe(0);
    });
    test('HashMap from Object', () => {
        const hm = HashMap.fromObject({
            'math': 'A',
            'english': 'C',
            'history': 'B'
        });
        expect(hm.get('math')).toBe('A');
        expect(hm.get('english')).toBe('C');
        expect(hm.get('history')).toBe('B');
    });
    test('Get Keys Test', () => {
        const hm = new HashMap();
        hm.set(1, 'Alpha');
        hm.set(2, 'Beta');
        hm.set(3, 'Gamma');
        expect(hm.keys()).toStrictEqual([1,2,3]);
    });
    test('Get Values Test', () => {
        const hm = new HashMap();
        hm.set(1, 'Alpha');
        hm.set(2, 'Beta');
        hm.set(3, 'Gamma');
        expect(hm.values()).toStrictEqual(['Alpha','Beta','Gamma']);
    });
    test('Get Entries Test', () => {
        const hm = new HashMap();
        hm.set(1, 'Alpha');
        hm.set(2, 'Beta');
        hm.set(3, 'Gamma');
        expect(hm.entries()).toStrictEqual([[1,'Alpha'],[2,'Beta'],[3,'Gamma']]);
    });
    test('Increase Capacity Test', () => {
        const hm = new HashMap(4);
        hm.set('a', 1);
        hm.set('b', 2);
        hm.set('c', 3);
        hm.set('d', 4);
        expect(hm.capacity()).toBe(8);
        expect(hm.length()).toBe(4);
        expect(hm.get('c')).toBe(3);
        expect(hm.get('a')).toBe(1);
    });
    test('Extend Test', () => {
        const hm = new HashMap();
        hm.set('a', 1);
        hm.set('b', 2);
        hm.set('c', 3);
        hm.set('d', 4);
        const hm2 = new HashMap();
        hm2.extend(hm);
        expect(hm2.length()).toBe(4);
        expect(hm2.get('a')).toBe(1);
        expect(hm2.get('d')).toBe(4);
    });
    test('Copy Test', () => {
        const hm = new HashMap();
        hm.set('a', 1);
        hm.set('b', 2);
        hm.set('c', 3);
        hm.set('d', 4);
        const hm2 = hm.copy();
        expect(hm2.length()).toBe(4);
        expect(hm2.get('a')).toBe(1);
        expect(hm2.get('d')).toBe(4);
    });
});