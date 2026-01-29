import { Flower } from './flower';

const MODEL_PATH = 'models/anemone_flower/';
const MTL_FILE = '12973_anemone_flower_v1_l2.mtl';
const OBJ_FILE = '12973_anemone_flower_v1_l2.obj';
const MODEL_SCALE = 0.1;

export class AnemoneFlower extends Flower {
  constructor(scale: number) {
    super();
    this.userData.mapColor = 'rgb(238, 237, 235)';
    this.loadAndAttachOBJModel({
      basePath: MODEL_PATH,
      externalScale: scale,
      modelScale: MODEL_SCALE,
      mtlFile: MTL_FILE,
      objectFile: OBJ_FILE,
    }).catch(console.error);
  }
}
