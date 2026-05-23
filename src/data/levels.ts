/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LevelConfig } from "../types";

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: "能量捕捉",
    type: "TAP_SPEED",
    difficulty: 1,
    timeLimit: 30,
    targetScore: 20,
    description: "点击屏幕上随机出现的能量球！"
  },
  {
    id: 2,
    name: "电路方向",
    type: "DIRECTIONAL_SWIPE",
    difficulty: 1,
    timeLimit: 30,
    targetScore: 15,
    description: "按照箭头方向快速滑动屏幕！"
  },
  {
    id: 3,
    name: "闪电闪避",
    type: "DODGE_FALLING",
    difficulty: 2,
    timeLimit: 40,
    targetScore: 100, // survive time or score
    description: "拖动小机器人避开掉落的红色火花！"
  },
  {
    id: 4,
    name: "色彩同步",
    type: "COLOR_MATCH",
    difficulty: 2,
    timeLimit: 30,
    targetScore: 15,
    description: "只点击与指示灯颜色相同的物品！"
  },
  {
    id: 5,
    name: "信号记忆",
    type: "SEQUENCE_MEMORY",
    difficulty: 3,
    timeLimit: 45,
    targetScore: 5, // rounds
    description: "记住亮起的顺序并按顺序点击！"
  },
  {
    id: 6,
    name: "电力收集",
    type: "COLLECT_ENERGY",
    difficulty: 3,
    timeLimit: 30,
    targetScore: 30,
    description: "尽可能快地收集绿色的环保能源！"
  },
  {
    id: 7,
    name: "快速反应",
    type: "REACTION_TEST",
    difficulty: 4,
    timeLimit: 30,
    targetScore: 10,
    description: "当信号灯变绿时，以最快速度点击！"
  },
  {
    id: 8,
    name: "路径追踪",
    type: "PATTERN_TRACE",
    difficulty: 4,
    timeLimit: 40,
    targetScore: 1,
    description: "沿着给定的路径画出完整的电路！"
  },
  {
    id: 9,
    name: "稳住核心",
    type: "STAY_ON_PATH",
    difficulty: 5,
    timeLimit: 30,
    targetScore: 500,
    description: "手指按住光点，跟随它在赛道上移动！"
  },
  {
    id: 10,
    name: "超级BOSS战",
    type: "BOSS_BATTLE",
    difficulty: 6,
    timeLimit: 60,
    targetScore: 100,
    description: "综合运用所有技巧，击改能量怪兽！"
  }
];
