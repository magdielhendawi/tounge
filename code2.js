gdjs.Untitled_32scene3Code = {};
gdjs.Untitled_32scene3Code.localVariables = [];
gdjs.Untitled_32scene3Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene3Code.GDNewSpriteObjects1= [];
gdjs.Untitled_32scene3Code.GDNewSpriteObjects2= [];
gdjs.Untitled_32scene3Code.GDNewSprite2Objects1= [];
gdjs.Untitled_32scene3Code.GDNewSprite2Objects2= [];
gdjs.Untitled_32scene3Code.GDNewSprite3Objects1= [];
gdjs.Untitled_32scene3Code.GDNewSprite3Objects2= [];
gdjs.Untitled_32scene3Code.GDNewSprite4Objects1= [];
gdjs.Untitled_32scene3Code.GDNewSprite4Objects2= [];


gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.Untitled_32scene3Code.GDNewSprite3Objects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32scene3Code.GDNewSpriteObjects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs.Untitled_32scene3Code.GDNewSprite3Objects1});
gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32scene3Code.GDNewSpriteObjects1});
gdjs.Untitled_32scene3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Untitled_32scene3Code.GDNewSprite2Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Untitled_32scene3Code.GDNewSprite3Objects1);
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDNewSprite3Objects1[i].putAroundObject((gdjs.Untitled_32scene3Code.GDNewSprite2Objects1.length !== 0 ? gdjs.Untitled_32scene3Code.GDNewSprite2Objects1[0] : null), 0, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32scene3Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Untitled_32scene3Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSprite3Objects1Objects, gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32scene3Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDNewSpriteObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32scene3Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.Untitled_32scene3Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSprite3Objects1Objects, gdjs.Untitled_32scene3Code.mapOfGDgdjs_9546Untitled_959532scene3Code_9546GDNewSpriteObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32scene3Code.GDNewSpriteObjects1 */
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDNewSpriteObjects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.Untitled_32scene3Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs.Untitled_32scene3Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.Untitled_32scene3Code.GDNewSprite4Objects1[i].getBehavior("Animation").setAnimationIndex(2);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "qq") > 10;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene4", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "qq");
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Untitled_32scene3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene3Code.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite3Objects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite3Objects2.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite4Objects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite4Objects2.length = 0;

gdjs.Untitled_32scene3Code.eventsList0(runtimeScene);
gdjs.Untitled_32scene3Code.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite3Objects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite3Objects2.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite4Objects1.length = 0;
gdjs.Untitled_32scene3Code.GDNewSprite4Objects2.length = 0;


return;

}

gdjs['Untitled_32scene3Code'] = gdjs.Untitled_32scene3Code;
