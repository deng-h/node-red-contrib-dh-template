module.exports = function(RED) {
    function TemplateNode(config) {
        RED.nodes.createNode(this,config);
        var node = this;
        node.on('input', function(msg) {
            // Your template code here
            node.send(msg);
        });
    }
    RED.nodes.registerType("node-red-contrib-template", TemplateNode);
}