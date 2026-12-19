// Run with node --test tests/calculator.cjs after npm ci.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const path = require('node:path');

function load(name) {
  const file = path.join(__dirname, '../lib/', name+'.ts');
  const {outputText} = ts.transpileModule(fs.readFileSync(file,'utf8'), {
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020},
  });
  const exports = {};
  new Function('exports','require', outputText)(exports,require);
  return exports;
}

test('Importes argentinos con y sin centavos',()=>{
  const {parseSalary}=load('salary');
  for(const v of ['1.500.000,00','1500000','1.500.000','$ 1.500.000,0']) assert.equal(parseSalary(v),1500000);
  assert.equal(parseSalary('1.500.000,50'),1500000.5);
  assert.equal(parseSalary('12,05'),12.05);
  for(const v of ['','0','-5','1.5','2,000','1,500,000.00','1.5.000','abc','0,00']) assert.equal(parseSalary(v),null);
});

test('Duración de calendario separada del redondeo y total original',()=>{
  const {calculateIndemnization}=load('calc');
  const input={startDate:'2020-03-01',endDate:'2026-11-15',bestMonthlySalary:1500000,
    dismissalType:'without_cause',preavisoGiven:false,includeVariableConcepts:true,applyReform2026:false};
  const result=calculateIndemnization(input);
  assert.deepEqual(result.elapsed,{years:6,months:8,days:14});
  assert.equal(result.seniorityYearsComputed,7);
  assert.equal(result.total,16280000);
  assert.equal(result.breakdown.reduce((sum,row)=>sum+row.amount,0),result.total);
  for(const dismissalType of ['resignation','with_cause']){
    const other=calculateIndemnization({...input,dismissalType});
    assert.equal(other.preaviso,0);
    assert.equal(other.antiguedadCompensation,0);
  }
  assert.throws(()=>calculateIndemnization({...input,endDate:input.startDate}));
});
