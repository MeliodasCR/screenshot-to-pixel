import { describe,expect,it } from 'vitest';
import { isCorrectOrder,wordExercises,goalPercent,earnedCoins } from '@/lib/learning';
describe('Word order practice',()=>{it('accepts the exact correct order',()=>{const exercise=wordExercises[0]!;expect(isCorrectOrder(exercise.answer,exercise.answer)).toBe(true);});it('rejects wrong or incomplete orders',()=>{const answer=wordExercises[0]!.answer;expect(isCorrectOrder([...answer].reverse(),answer)).toBe(false);expect(isCorrectOrder(answer.slice(1),answer)).toBe(false);});});
describe('Daily learning goal',()=>{it('fills smoothly up to the goal without overflowing',()=>{expect(goalPercent(1,3)).toBeCloseTo(33.3333);expect(goalPercent(4,3)).toBe(100);expect(goalPercent(0,3)).toBe(0);expect(goalPercent(1,0)).toBe(0);});});
describe('Saved-answer rewards',()=>{it('earns five coins per correct answer and none for mistakes',()=>{expect(earnedCoins(3)).toBe(15);expect(earnedCoins(0)).toBe(0);});});
