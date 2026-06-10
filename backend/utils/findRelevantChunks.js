function findRelevantChunks(chunks, question) {
  const questionWords = question
    .toLowerCase()
    .split(" ")
    .filter((word) => word.length > 2);

  const scoredChunks = chunks.map((chunk) => {
    let score = 0;

    const lowerChunk = chunk.toLowerCase();

    questionWords.forEach((word) => {
      if (lowerChunk.includes(word)) {
        score++;
      }
    });

    return {
      chunk,
      score,
    };
  });

  scoredChunks.sort(
    (a, b) => b.score - a.score
  );

  return scoredChunks
    .slice(0, 3)
    .map((item) => item.chunk);
}

module.exports = findRelevantChunks;