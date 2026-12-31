import {jarTinProductCodes} from './container-packaging';
import type { PackagingProduct } from './products';
// Review prompts, not factory tolerances or claims of validated performance.
const checks: Record<string, [string,string]> = {
 'fold-flat':['Check that the continuous cover, rear spine and full-depth magnetic flap align in both formed and flat states. Review inward-folding corner gussets, insert removal and corner fixing on the physical sample; do not assume permanent corner adhesives permit repeated flattening.','核对一体外壳、背脊和整高磁吸前翻盖在成型与折平时的对应关系。实物检查内折四角、内托取放及固定方式；不能假定永久粘胶四角可以反复拆折。'],
 'lift-off':['Check the lid internal size against the wrapped base external size, insertion depth and removal force. The lid is fully separate; it has no hinge.','核对上盖内尺寸与裱糊后底盒外尺寸、套入深度和取盖手感。盖底完全分离，无铰链。'],
 drawer:['Check sleeve internal clearance against the finished tray, full travel and pull-tab attachment. Test with the actual product loaded.','核对套筒内空间与成品抽匣配合、完整抽拉行程和拉带固定；装入实物后测试。'],
 book:['Check the spine hinge allowance, cover alignment and concealed magnet positions/polarity. Verify closure without the lid pressing on the product.','核对书脊转折余量、盖面齐口及隐藏磁铁的位置和极性；合盖不得挤压产品。'],
 'double-door':['Check left/right door symmetry, centre seam and both hinge allowances. Verify opening clearance and closure alignment with the loaded insert.','核对左右门对称、中央门缝和两侧转折余量；装入内托及产品后检查开门空间和闭合齐口。'],
 shoulder:['Check the shoulder attachment, exposed height and lid clearance. Confirm the lid seats without catching the neck or pressing on contents.','核对围边固定、露肩高度和盖内配合；上盖应正常落位，不挂住围边或压到产品。'],
 'stacked-drawers':['Check each drawer independently: sleeve clearance, divider support, pull attachment and clearance from adjacent drawers when loaded.','逐层检查抽屉配合、隔板支撑、拉带固定及装载后与相邻抽屉的间隙。'],
 hexagonal:['Check matching lid/base polygons, corner joints and wrap turn-ins. Review all six corners for interference during lid removal.','核对盖底多边形配合、转角拼接和包边；检查六个角取盖时是否干涉。'],
 round:['Check lid/base diameter clearance, roundness, wall seam and top/bottom joints. Test lid removal with the finished wrap applied.','核对盖底直径配合、圆度、筒壁接缝及顶底连接；裱糊完成后测试取盖。'],
 tiered:['Check tray stacking support, access to the lower layer and lift-tab attachment. Loaded trays must be removable without disturbing the other layer.','核对层间承托、下层取放通道和提带固定；装载后应能取出托盘而不碰乱另一层。'],
};
export function engineeringChecks(p:PackagingProduct,zh=false){
 if(p.family==='metal')return zh?[
   '先说明是独立包装还是直接接触内容物。按目标市场和预期用途核对内表面材料与文件。',
   '分别记录含盖和合页的外尺寸、可用内部尺寸、卷边和扣合位置。另有纸质外盒时按装好的罐体核配。'
 ]:[
   'Identify any direct contact with the contents. Ask for documentation for the proposed coating, intended use and destination.',
   'Record usable inside space and the closed outside dimensions including rim, hinge and latch. Size a separate paper outer box around the assembled tin.'
 ];
 const extra: Record<string,[string,string]> = {
 'carry-window':['Review the window edge, handle bridge, corner support and exposure during carrying with the largest fitted product.','装入最大规格实物，核对窗边、握位、角部支撑及提拿时露出的位置。'],
 tuck:['Check tuck retention, dust-flap clearance, crease cracking and glued seam with the actual contents.','装入实物后检查插舌、防尘翼、压痕爆线和糊口。'],
 'auto-bottom':['Check bottom-lock engagement, glue pattern, squareness and loaded bottom support; also review top tuck retention.','检查锁底咬合、胶位、方正度和装载承托，同时检查顶插舌保持力。'],
 'envelope-carton':['Slide the finished carrier to each stop and check motif alignment, flap retention and insertion without snagging the pouch.','将成品底卡推至各限位，检查开窗图案对位、封舌保持力与装袋时是否刮碰。'],
 'window-tuck':['Check window border strength, film attachment, product clearance and tuck retention.','检查开窗边框强度、胶片固定、产品间隙与插舌保持力。'],
 'sleeve-carton':['Check thin-board tray creases, sleeve clearance and loaded sliding; this is folded paperboard, not wrapped greyboard.','检查薄卡托盘压痕、套筒间隙及装载抽拉；本款是折叠卡纸，不是裱灰板。'],
 pillow:['Check curved end-flap overlap, crease quality and available internal space with the actual product.','检查弧形端翼叠合、压痕及装入实物后的内部空间。'],
 gable:['Check roof-panel locking, handle bridge and loaded carrying before approval.','确认斜顶锁合、手挽连接处及装载提携。'],
 'hex-carton':['Check all six folds, glued seam, tuck alignment and product fit.','检查六边折线、糊口、插口齐位和产品配合。'],
 mailer:['Check side-wing locking, flute direction and packed movement; review transit testing.','检查侧翼锁合、楞向、装载位移和运输测试。'],
 'divided-mailer':['Check side-wing locks, divider fit, product movement and loaded transit testing.','检查侧翼锁合、分隔配合、产品位移和装载运输测试。'],
 rsc:['Check flap meeting, sealing method, board grade and the complete loaded shipping pack.','检查摇盖对口、封箱方式、纸板规格及完整装载运输包装。'],
 'corr-sleeve':['Check flute-edge clearance, tray retention and loaded sliding and transit protection.','检查楞边间隙、托盘保持、装载抽拉及运输保护。'],
 'ribbon-bag':['Confirm bag width × gusset × height, handle anchoring, bottom reinforcement and loaded testing.','确认袋宽×侧褶×袋高、提手固定、袋底加强及装载测试。'],
 'diecut-bag':['Check handle-hole reinforcement, edge tearing, bottom strength and loaded carrying.','检查手挽孔加强、边缘撕裂、袋底强度及装载提携。']
 };
 const bagStructure=['cord-bag','twisted-bag','flat-handle-bag'].includes(p.structure)?'ribbon-bag':p.structure;
 const pair=p.code==='MTT-R1306'
   ? ['Load the upper panel before judging drawer travel. Check the pull, the front gap and the lid stay together.', '装好上层后再判断抽屉行程。一起核对拉带、抽屉面间隙与翻盖支撑。']
   : checks[p.structure]||extra[bagStructure];
 const notes=[...(pair?[pair[zh?1:0]]:[]),zh?'尺寸请分别确认成品内尺寸、成品外尺寸和产品最大外廓。内托槽位需要取放空间；图片不能确定公差、板厚或运输保护效果。':'Confirm finished internal dimensions, finished external dimensions and the product maximum envelope separately. Insert cavities need removal access; images do not establish tolerances, board thickness or transit performance.'];
 if(['tea-coffee-chocolate','bakery-food','nutrition-wellness'].includes(p.category))notes.push(zh?'明确食品或营养品是否独立密封包装。若材料直接接触内容物，需按目标市场核对接触材料及适用证明；外盒外观不代表食品接触合格。':'Specify whether contents have separate sealed primary packaging. For direct contact, review contact materials and applicable evidence for the destination market; an outer box image does not establish food-contact suitability.');
 if(p.category==='jewelry-watches')notes.push(zh?'使用实际首饰或手表检查内衬摩擦、固定和取放；绒布外观不能证明防刮或防变色性能。':'Check lining abrasion, retention and removal with the actual jewelry or watch; a fabric appearance does not establish scratch or tarnish protection.');
 if(jarTinProductCodes.has(p.code))notes.push(zh?'罐装产品请提供装好盖后的最大外径或长宽、总高和装填重量。分开核对罐身支撑、盖沿间隙与手指取放位置，避免用装饰盖承担提取力。当前页面介绍纸质外盒，罐体材质、密封和内表面要求请另行列明。':'For jarred or tinned contents, provide maximum outside diameter or length/width with the lid fitted, total height and filled weight. Review body support, lid-rim clearance and finger access separately; avoid relying on a decorative lid to lift the product. This page specifies the paper outer box; list container material, seal and internal-surface requirements separately.');
 return notes;
}
