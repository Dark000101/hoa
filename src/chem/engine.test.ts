import test from 'node:test';
import assert from 'node:assert/strict';
import {
  matchReactionFromCards,
  findPossibleReactionsForCard,
  computeSimulatedPredictions,
  evaluatePredictions,
  calculateReactionRateFactor,
  validateTeachableMachineUrl,
  generateReactionSnippet,
  generateStandaloneHtml,
} from './engine';

import { CHEMICAL_CARDS, CHEMICAL_REACTIONS } from './reactions';

test('dataset includes 30 reactions (including Grade 12 Ch.1-4) with unique chemical card pairs', () => {
  assert.equal(CHEMICAL_REACTIONS.length, 30);
  assert.equal(CHEMICAL_CARDS.length, 30);
  const pairKeys = CHEMICAL_REACTIONS.map((r) => [...r.requiredCardIds].sort().join('+'));
  assert.equal(new Set(pairKeys).size, CHEMICAL_REACTIONS.length);
  const chapters = new Set(CHEMICAL_REACTIONS.map((r) => r.chapter));
  assert.ok(chapters.has('Chương 1 · Este – Lipit'));
  assert.ok(chapters.has('Chương 2 · Cacbohiđrat'));
  assert.ok(chapters.has('Chương 3 · Amin – Protein'));
  assert.ok(chapters.has('Chương 4 · Polime'));
});

test('matchReactionFromCards matches inorganic and Grade 12 Ch.1-4 reactions regardless of order', () => {
  const r1 = matchReactionFromCards(['Na', 'H2O']);
  const r2 = matchReactionFromCards(['H2O', 'Na']);
  assert.ok(r1);
  assert.equal(r1.id, 'na-h2o');
  assert.equal(r2?.id, 'na-h2o');

  assert.equal(matchReactionFromCards(['CH3COOC2H5', 'NaOH'])?.id, 'este-naoh');
  assert.equal(matchReactionFromCards(['AgNO3_NH3', 'Glucozo'])?.id, 'glucozo-trangbac');
  assert.equal(matchReactionFromCards(['Br2', 'Anilin'])?.id, 'anilin-br2');
  assert.equal(matchReactionFromCards(['Protein', 'CuOH2'])?.id, 'protein-cuoh2');
  assert.equal(matchReactionFromCards(['XucTac', 'Etilen'])?.id, 'etilen-pe');
  assert.equal(matchReactionFromCards(['VinylClorua', 'XucTac'])?.id, 'vinylclorua-pvc');
});

test('matchReactionFromCards returns null when incompatible or single card', () => {
  assert.equal(matchReactionFromCards(['Na']), null);
  assert.equal(matchReactionFromCards(['Na', 'AgNO3']), null);
});

test('findPossibleReactionsForCard lists compatible reactions for Fe', () => {
  const reactions = findPossibleReactionsForCard('Fe');
  const ids = reactions.map((r) => r.id);
  assert.ok(ids.includes('fe-cuso4'));
  assert.ok(ids.includes('fe-hcl'));
});

test('computeSimulatedPredictions assigns high probability to active cards and BG when empty', () => {
  const emptyScores = computeSimulatedPredictions([]);
  assert.equal(emptyScores[0].cardId, 'BG');
  assert.ok(emptyScores[0].probability > 0.9);

  const pairScores = computeSimulatedPredictions(['Fe', 'CuSO4']);
  const feScore = pairScores.find((s) => s.cardId === 'Fe');
  const cuso4Score = pairScores.find((s) => s.cardId === 'CuSO4');
  assert.ok(feScore && feScore.probability > 0.85);
  assert.ok(cuso4Score && cuso4Score.probability > 0.85);
});

test('evaluatePredictions transitions through WAITING_PARTNER, CONFIRMING, and REACTING', () => {
  const oneCard = computeSimulatedPredictions(['AgNO3']);
  const waiting = evaluatePredictions(oneCard, 85, 3, 3);
  assert.equal(waiting.status, 'WAITING_PARTNER');
  assert.ok(waiting.possiblePartners.some((r) => r.id === 'agno3-nacl'));

  const twoCards = computeSimulatedPredictions(['AgNO3', 'NaCl']);
  const confirming = evaluatePredictions(twoCards, 85, 1, 3);
  assert.equal(confirming.status, 'CONFIRMING');

  const reacting = evaluatePredictions(twoCards, 85, 3, 3);
  assert.equal(reacting.status, 'REACTING');
  assert.equal(reacting.matchedReaction?.id, 'agno3-nacl');
});

test('evaluatePredictions respects strict threshold', () => {
  const twoCards = computeSimulatedPredictions(['Na', 'H2O']);
  // Set threshold higher than simulated score (0.918 -> 92%+)
  const evalHighThreshold = evaluatePredictions(twoCards, 98, 3, 3);
  assert.equal(evalHighThreshold.status, 'IDLE');
});

test('calculateReactionRateFactor scales monotonically with temperature', () => {
  assert.equal(calculateReactionRateFactor(10), 0.6);
  assert.equal(calculateReactionRateFactor(90), 2.4);
  assert.ok(calculateReactionRateFactor(60) > calculateReactionRateFactor(25));
});

test('validateTeachableMachineUrl validates and normalizes trailing slashes', () => {
  const empty = validateTeachableMachineUrl('   ');
  assert.equal(empty.valid, false);

  const invalid = validateTeachableMachineUrl('not a url');
  assert.equal(invalid.valid, false);

  const valid = validateTeachableMachineUrl('https://teachablemachine.withgoogle.com/models/xyz123');
  assert.equal(valid.valid, true);
  assert.equal(valid.normalizedBaseUrl, 'https://teachablemachine.withgoogle.com/models/xyz123/');

  const withModelJson = validateTeachableMachineUrl('https://teachablemachine.withgoogle.com/models/xyz123/model.json');
  assert.equal(withModelJson.valid, true);
  assert.equal(withModelJson.normalizedBaseUrl, 'https://teachablemachine.withgoogle.com/models/xyz123/');
});

test('generateReactionSnippet produces target-specific Vietnamese/code output', () => {
  const jsCode = generateReactionSnippet('na-h2o', 'javascript');
  assert.ok(jsCode.includes('The_Na'));
  assert.ok(jsCode.includes('tmImage.load'));

  const p5Code = generateReactionSnippet('fe-cuso4', 'p5js');
  assert.ok(p5Code.includes('ml5.imageClassifier'));
  assert.ok(p5Code.includes('Fe + CuSO₄'));

  const scratchCode = generateReactionSnippet('agno3-nacl', 'scratch');
  assert.ok(scratchCode.includes('Scratch'));
  assert.ok(scratchCode.includes('The_AgNO3'));
});

test('generateStandaloneHtml generates complete HTML file for chosen reaction', () => {
  const html = generateStandaloneHtml('glucozo-trangbac');
  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(html.includes('The_Glucozo'));
  assert.ok(html.includes('The_Tollens'));
  assert.ok(html.includes('tmImage.load'));
});
