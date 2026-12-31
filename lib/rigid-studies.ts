import type {RigidOpening} from './buyer-brief';

type View=[number,string,string];
export type RigidStudy={
  id: RigidOpening; code:string; page:string; title:string; product:string;
  choose:string; space:string; risk:string; price:string;
  question:string; answer:string; views:[View,View,View]; record:string;
};
// Only views of the named concept belong in each set. These are plans for review,
// not a record of acceptance tests on a specific customer job.
export const studies:RigidStudy[]=[
  {
    id:'lift-off',code:'MTT-R0101',page:'lift-off-lid-boxes',title:'Lift-off lid',product:'Single perfume bottle',
    choose:'A single bottle shown from above. Two separate pieces let the whole tray stay in view.',
    space:'Leave clear space to lift and put down the lid.',
    risk:'A tight lid can lift the base with it. Check again with the real bottle loaded.',
    price:'Two wrapped components, lid depth and the insert around the bottle shoulders.',
    question:'Can the buyer remove the bottle without pulling on its cap?',
    answer:'Measure over the cap and the widest shoulders, then identify where fingers can reach the glass. On the sample, lift the lid with the base on a level surface. Watch whether the base rises. Lift the bottle from its sides and note any drag against the printed label.',
    views:[[1,'Lid and ribbon','Remove any loose ribbon before checking lid drag.'],[3,'Bottle seat','Mark the shoulder, cap and two possible grip points.'],[4,'Wrapped corner','Check for a raised edge where the wrap turns inward.']],
    record:'Record the capped height, loaded weight and whether the base follows the lid. If it does, revise the fit and repeat with the same bottle.',
  },{
    id:'drawer',code:'MTT-R1302',page:'drawer-boxes',title:'Drawer',product:'Four fragrance vials',
    choose:'A discovery set opened in sequence. A sliding tray keeps small pieces together.',
    space:'Allow a full tray length in front of the sleeve.',
    risk:'A folded card or pull tab may catch inside the sleeve when loaded.',
    price:'A wrapped tray and sleeve, four vial seats, card pocket and pull tab.',
    question:'Will the drawer close with all four vials and the card in place?',
    answer:'Measure the widest capped vial and the finished folded card separately. Trial the drawer empty, with all four vials, then with the card inserted. Stop at the first catch. Compare the card edge, ribbon attachment and tallest cap before changing the width of the entire tray.',
    views:[[2,'Closed drawer','Check the ribbon exit against the mouth of the sleeve.'],[3,'Four seats and a card','Lift the centre vials. Check that the card clears its pocket.'],[4,'Pull tab','Check the attachment from inside on the physical tray.']],
    record:'Request a separate empty-tray view. Record which load first rubs, its position, and whether a revised pocket lets the card sit below the rim.',
  },{
    id:'book',code:'MTT-R0103',page:'magnetic-book-boxes',title:'Magnetic book',product:'Jar and two bottles',
    choose:'A coordinated set with a place for a message inside the attached lid.',
    space:'Reserve space behind the spine for the lid to swing open.',
    risk:'The lid may press on a pump before the magnets meet.',
    price:'Spine construction, closure hardware and how many different product profiles share the insert.',
    question:'Which item reaches the lid first?',
    answer:'Measure each item as it will be packed. Include the jar cap and the pump or dropper in its shipping position. Start with the tallest closure and close the sample slowly. Repeat with all three items. Check for a mark on the inside lid and make sure the jar can be removed without disturbing its neighbours.',
    views:[[1,'Front closure','Review where the cover meets the body.'],[0,'Open presentation','Allow room behind the spine on the display shelf.'],[3,'Mixed heights','Check each position with the adjacent item loaded.']],
    record:'List each filled height, the point of any contact and the orientation of the bottles. Recheck the closure after changing an insert depth.',
  },{
    id:'double-door',code:'MTT-R1307',page:'double-door-rigid-boxes',title:'Double door',product:'Upright display frame',
    choose:'An upright presentation where two panels reveal the product together.',
    space:'Keep both sides clear for the panels. Check the base on a level shelf.',
    risk:'Uneven loading can move the centre seam or tip the display.',
    price:'Two hinged doors, matching finishes, a frame and the load-bearing support.',
    question:'Do the doors still meet with the item in place?',
    answer:'Start with the empty frame on a level surface. Record the centre gap at the top, middle and bottom. Repeat with the intended product supported by the base. Open each door fully and watch for interference at the corners. Agree the acceptable gap on the actual sample before releasing artwork across the seam.',
    views:[[1,'Centre seam','Note three gap readings on the same vertical line.'],[3,'Door travel','Swing each door independently. Mark the first contact.'],[2,'Open frame','Repeat with the real product. This view shows an empty frame.']],
    record:'Keep the empty and loaded readings against one sample ID. After changing support or hinge position, repeat all three readings with the same load.',
  },{
    id:'shoulder',code:'MTT-R0105',page:'shoulder-neck-boxes',title:'Shoulder and neck',product:'Face cream jar',
    choose:'A visible reveal line around a jar or small object with a separate lift-off lid.',
    space:'Provide lifting room above and grip space beside the jar.',
    risk:'The cap may touch the lid or the neck may drag against the wrap.',
    price:'A separate neck, exposed band finish, jar seat and lid alignment.',
    question:'Does the lid stop at the shoulder or on the jar?',
    answer:'Seat the empty lid and record the visible band at each corner. Fit the capped jar in the insert, close again without pushing, and compare those readings. A tilted lid calls for a separate check of cap height, insert seating and the neck. Repeat before changing the assembly drawing.',
    views:[[1,'Closed band','Compare all corners under the same light.'],[0,'Lid removed','Check where the lid actually seats.'],[3,'Jar footprint','Check finger access around the largest cap.']],
    record:'Record the maximum closed jar diameter, height, weight and four band readings on the same sample. Agree a visual limit against the approved piece.',
  },{
    id:'fold-flat',code:'MTT-R1218',page:'collapsible-rigid-boxes',title:'Fold-flat magnetic',product:'Notebook and pen set',
    choose:'A kit assembled at destination when empty storage space matters.',
    space:'Allow bench space and time to set corners and add loose inserts.',
    risk:'A fixed corner may not be suitable for repeated collapse. Trial the actual assembly order.',
    price:'Corner tabs, magnets, separately packed inserts and the cost of local assembly.',
    question:'What actually travels flat?',
    answer:'Compare a carton of empty shells with a complete shipment that includes dividers, pen supports and pack-out supplies. Time the first assembly with the packing team. Check that the notebook remains flat and that the pen clip clears the cover. Use the final carton count when comparing freight options.',
    views:[[5,'Opened shell','List all loose parts that need to travel separately.'],[4,'Corner construction','Check alignment before pressing an adhesive tab.'],[3,'Notebook and pen','Try the real clip, notebook spine and any ribbon in place.']],
    record:'Record shell count per carton, insert cartons, assembly time and the final packed size. Compare the total shipment on the same freight basis.',
  },
];
export const studyFor=(code:string)=>studies.find(s=>s.code===code);
export const studyPath=(id:RigidOpening)=>'/packaging/'+studies.find(s=>s.id===id)!.page;
