---
title: "After AllGather: Who Is Waiting in MoE Combine?"
summary: "Five interactive diagrams explore expert imbalance, p99 latency, and numerical drift across layers on two AMD MI355X GPUs."
date: 2026-12-30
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
accent: "coral"
links:
  - label: "Report"
    href: "https://altocumuli.github.io/posts/after-all-gather/"
---

[阅读中文交互文章《AllGather 之后，谁在等谁？》](/posts/after-all-gather/)

## What did the faster GPU do with 160 extra microseconds?

Delaying the GPU that reached Combine first added just 2.08 μs to median layer latency. Delaying its peer by the same amount added 159.64 μs. Swapping expert partitions reversed the arrival order. The article follows that imbalance from the router to the GPU workgroups that compute each expert's output.

## Can expert placement improve the tail?

With 4,096 and 3,584 tokens on two MI355X GPUs, each GPU kept eight extra experts in memory. The GPUs reused the routing information from AllGather to decide which replicas to execute. Layer 0 p99 fell by 1.18% to 1.42% against the same process's baseline without migration. The three runs replayed the same 81 input pairs.

The two-layer experiments measured a separate risk. Changing how expert outputs are grouped can affect the next layer's Top-6 choices. Even a deterministic reduction that reproduced its own output across placements exceeded the error threshold against the original implementation.

[Part 1 · AllGather for MoE Expert Parallelism on AMD MI355X](/posts/ep-all-gather/)
