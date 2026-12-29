import test from 'node:test'
import assert from 'node:assert'
import { average, filterStudents, passFail } from '../src/stats.js'
const d = [{ department: 'CSE', semester: 1, marks: 80 }, { department: 'ECE', semester: 2, marks: 30 }]
test('average marks', () => { assert.equal(average(d), 55); assert.equal(average([]), 0) })
test('filters', () => assert.equal(filterStudents(d, 'CSE', '1').length, 1))
test('pass/fail counts', () => assert.deepEqual(passFail(d).map((x) => x.value), [1, 1]))
