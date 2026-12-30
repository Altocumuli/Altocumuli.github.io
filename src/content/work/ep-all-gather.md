---
title: "AllGather for MoE Expert Parallelism on AMD MI355X"
summary: "A Chinese interactive guide to expert routing, GPU memory access, and the effect of communication on full-layer latency."
date: 2026-12-28
type: "Technical Report"
status: "Interactive article · 中文"
featured: false
draft: false
authors:
  - "Jinghan Yang"
tags:
  - "Expert parallelism"
  - "GPU communication"
  - "ROCm"
accent: "cyan"
links:
  - label: "Report"
    href: "https://altocumuli.github.io/posts/ep-all-gather/"
---

[阅读中文交互文章《MoE 的 AllGather，到底在搬什么？》](/posts/ep-all-gather/)

## How much of a sparse route is local?

One token activates six of 384 experts. In two batches of 8,192 tokens on two GPUs, only 117 and 69 tokens could skip a remote copy. The interactive diagrams trace a token from its expert assignments to the 16-byte reads that assemble its activation on each GPU.

## What improved full-layer latency?

Moving row-wise MXFP8 quantization ahead of AllGather reduced the logical dispatch payload by 48.21%. With RCCL AllGather and AITER ReduceScatter, median Layer 0 latency fell by 8.39% and 8.81% for two inputs at 4,096 tokens per rank. The BF16 baseline already overlapped shared-expert execution with dispatch.

The measurements cover a single DeepSeek V4.1 Flash prefill layer on two MI355X GPUs. The four-, eight-, and sixteen-rank examples replay recorded routing decisions.

[Part 2 · After AllGather: Who Is Waiting in MoE Combine?](/posts/after-all-gather/)
