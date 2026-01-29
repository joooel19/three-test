import * as THREE from 'three';
import { Tree as BaseTree, TreePreset } from '@dgreenheck/ez-tree';

export type TreePreset = keyof typeof TreePreset;

export class Tree extends THREE.LOD {
  get isBush(): boolean {
    return Boolean(this.userData.isBush);
  }

  set isBush(value: boolean) {
    this.userData.isBush = value;
  }

  static create(type: TreePreset, seed: number): Tree {
    const treePrototype = new BaseTree();
    treePrototype.loadPreset(type);
    treePrototype.options.seed = seed;
    treePrototype.generate();

    const tree = new Tree();
    tree.addLevel(treePrototype, 0);
    tree.addLevel(new THREE.Object3D(), 480);
    const isBush = type.toLowerCase().includes('bush');
    tree.isBush = isBush;
    return tree;
  }
}
