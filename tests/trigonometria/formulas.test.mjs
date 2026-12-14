import test from 'node:test';import assert from 'node:assert/strict';
import {FORMULAS,CATEGORIES} from '../../src/boards/trigonometria/catalog.js';
import {formulaAST,normalizeFormula} from '../../src/boards/trigonometria/math.js';
import {validPlaced,LIMIT} from '../../src/boards/trigonometria/model.js';
const walk=(node,kind)=>[...(node.tag===kind?[node]:[]),...node.children.flatMap(c=>walk(c,kind))];
test('catalog stays empty until the user supplies new formulas',()=>{assert.deepEqual(CATEGORIES,[]);assert.deepEqual(FORMULAS,[]);});

test('ratios, square roots, powers and subscripts retain mathematical structure',()=>{assert.equal(walk(formulaAST('\\sin\\theta=O/H'),'mfrac').length,1);assert.equal(walk(formulaAST('\\sin\\theta=1/\\csc\\theta'),'mfrac').length,1);assert.equal(walk(formulaAST('\\sin\\theta/\\cos\\theta'),'mfrac').length,1);assert.equal(walk(formulaAST('\\sqrt3/2'),'msqrt').length,1);assert.equal(walk(formulaAST('\\sqrt3/2'),'mfrac').length,1);assert.equal(walk(formulaAST('\\theta_{\\mathrm{rad}}=r^2'),'msub').length,1);assert.equal(walk(formulaAST('\\theta_{\\mathrm{rad}}=r^2'),'msup').length,1);assert.equal(walk(formulaAST('T=2\\pi/\\lvert B\\rvert'),'mfrac').length,1);assert.throws(()=>formulaAST('\\html{bad}'));assert.throws(()=>formulaAST('\\frac{1}{2'));});
test('removed formula identifiers cannot be restored or shared',()=>{assert.equal(validPlaced([]),true);assert.equal(validPlaced([{id:'old-card',formula:'4-1',x:.1,y:.1,w:.5,h:.3,size:24}]),false);});
import {nextPlacement} from '../../src/boards/trigonometria/model.js';
test('initial formula cards occupy separate spaces instead of covering one another',()=>{const cards=[];for(let i=0;i<6;i++){const h=.22,slot=nextPlacement(cards,h);assert.ok(slot.x+slot.w<=1);assert.ok(slot.y+h<=1);for(const p of cards)assert.ok(slot.x>=p.x+p.w||slot.x+slot.w<=p.x||slot.y>=p.y+p.h||slot.y+h<=p.y);cards.push({...slot,h});}});
test('long formulas can use a wide card without covering prior cards',()=>{const first={...nextPlacement([],.22),h:.22},wide={...nextPlacement([first],.28,.86),h:.28};assert.equal(wide.w,.86);assert.ok(wide.x+wide.w<=1);assert.ok(wide.y>=first.y+first.h);});
