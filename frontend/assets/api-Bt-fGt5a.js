/* Adapted workflow templates, Comfy-Org/workflow_templates v0.11.145.
MIT License

Copyright (c) 2023-present Comfy Org

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const packaged38={"local":{"SDXL_Forecast":{"last_node_id":9,"last_link_id":10,"nodes":[{"id":1,"type":"CheckpointLoaderSimple","pos":[0,0],"size":[315,190],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","links":[1],"slot_index":0},{"name":"CLIP","type":"CLIP","links":[2,3],"slot_index":1},{"name":"VAE","type":"VAE","links":[9],"slot_index":2}],"properties":{"Node name for S&R":"CheckpointLoaderSimple"},"widgets_values":[""]},{"id":2,"type":"ForecastCache","pos":[355,0],"size":[315,190],"flags":{},"order":1,"mode":0,"inputs":[{"name":"model","type":"MODEL","link":1}],"outputs":[{"name":"MODEL","type":"MODEL","links":[4],"slot_index":0}],"properties":{"Node name for S&R":"ForecastCache"},"widgets_values":[0.2,0.15,0.9,2]},{"id":3,"type":"CLIPTextEncode","pos":[355,225],"size":[315,190],"flags":{},"order":2,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":2}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[5],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":["A lighthouse above the sea at dusk, soft blue light"]},{"id":4,"type":"CLIPTextEncode","pos":[355,450],"size":[315,190],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":3}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[6],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":[""]},{"id":5,"type":"EmptyLatentImage","pos":[0,675],"size":[315,190],"flags":{},"order":4,"mode":0,"inputs":[],"outputs":[{"name":"LATENT","type":"LATENT","links":[7],"slot_index":0}],"properties":{"Node name for S&R":"EmptyLatentImage"},"widgets_values":[1024,1024,1]},{"id":6,"type":"KSampler","pos":[710,0],"size":[315,420],"flags":{},"order":5,"mode":0,"inputs":[{"name":"model","type":"MODEL","link":4},{"name":"positive","type":"CONDITIONING","link":5},{"name":"negative","type":"CONDITIONING","link":6},{"name":"latent_image","type":"LATENT","link":7}],"outputs":[{"name":"LATENT","type":"LATENT","links":[8],"slot_index":0}],"properties":{"Node name for S&R":"KSampler"},"widgets_values":[42,"randomize",25,6,"euler","normal",1]},{"id":7,"type":"VAEDecode","pos":[1065,0],"size":[315,190],"flags":{},"order":6,"mode":0,"inputs":[{"name":"samples","type":"LATENT","link":8},{"name":"vae","type":"VAE","link":9}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[10],"slot_index":0}],"properties":{"Node name for S&R":"VAEDecode"},"widgets_values":[]},{"id":8,"type":"SaveImage","pos":[1065,225],"size":[315,190],"flags":{},"order":7,"mode":0,"inputs":[{"name":"images","type":"IMAGE","link":10}],"outputs":[],"properties":{"Node name for S&R":"SaveImage"},"widgets_values":["LocalLab_SDXL_Forecast"]},{"id":9,"type":"MarkdownNote","pos":[710,450],"size":[315,190],"flags":{},"order":8,"mode":0,"inputs":[],"outputs":[],"properties":{"Node name for S&R":"MarkdownNote"},"widgets_values":["SDXL_Forecast \u2022 Choose an SDXL checkpoint containing CLIP and VAE. Bypass Forecast Cache for a baseline with the same fixed seed."]}],"links":[[1,1,0,2,0,"MODEL"],[2,1,1,3,0,"CLIP"],[3,1,1,4,0,"CLIP"],[4,2,0,6,0,"MODEL"],[5,3,0,6,1,"CONDITIONING"],[6,4,0,6,2,"CONDITIONING"],[7,5,0,6,3,"LATENT"],[8,6,0,7,0,"LATENT"],[9,1,2,7,1,"VAE"],[10,7,0,8,0,"IMAGE"]],"groups":[],"config":{},"extra":{},"version":0.4},"Z_Image_Turbo":{"last_node_id":10,"last_link_id":9,"nodes":[{"id":1,"type":"UNETLoader","pos":[0,0],"size":[315,190],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","links":[3],"slot_index":0}],"properties":{"Node name for S&R":"UNETLoader"},"widgets_values":["","default"]},{"id":2,"type":"CLIPLoader","pos":[0,225],"size":[315,190],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[1,2],"slot_index":0}],"properties":{"Node name for S&R":"CLIPLoader"},"widgets_values":["","lumina2"]},{"id":3,"type":"VAELoader","pos":[0,450],"size":[315,190],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[{"name":"VAE","type":"VAE","links":[8],"slot_index":0}],"properties":{"Node name for S&R":"VAELoader"},"widgets_values":[""]},{"id":4,"type":"CLIPTextEncode","pos":[355,225],"size":[315,190],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":1}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[4],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":["A lighthouse above the sea at dusk, soft blue light"]},{"id":5,"type":"CLIPTextEncode","pos":[355,450],"size":[315,190],"flags":{},"order":4,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":2}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[5],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":[""]},{"id":6,"type":"EmptySD3LatentImage","pos":[0,675],"size":[315,190],"flags":{},"order":5,"mode":0,"inputs":[],"outputs":[{"name":"LATENT","type":"LATENT","links":[6],"slot_index":0}],"properties":{"Node name for S&R":"EmptySD3LatentImage"},"widgets_values":[1024,1024,1]},{"id":7,"type":"KSampler","pos":[710,0],"size":[315,420],"flags":{},"order":6,"mode":0,"inputs":[{"name":"model","type":"MODEL","link":3},{"name":"positive","type":"CONDITIONING","link":4},{"name":"negative","type":"CONDITIONING","link":5},{"name":"latent_image","type":"LATENT","link":6}],"outputs":[{"name":"LATENT","type":"LATENT","links":[7],"slot_index":0}],"properties":{"Node name for S&R":"KSampler"},"widgets_values":[42,"randomize",9,1,"euler","normal",1]},{"id":8,"type":"VAEDecode","pos":[1065,0],"size":[315,190],"flags":{},"order":7,"mode":0,"inputs":[{"name":"samples","type":"LATENT","link":7},{"name":"vae","type":"VAE","link":8}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[9],"slot_index":0}],"properties":{"Node name for S&R":"VAEDecode"},"widgets_values":[]},{"id":9,"type":"SaveImage","pos":[1065,225],"size":[315,190],"flags":{},"order":8,"mode":0,"inputs":[{"name":"images","type":"IMAGE","link":9}],"outputs":[],"properties":{"Node name for S&R":"SaveImage"},"widgets_values":["LocalLab_Z_Image_Turbo"]},{"id":10,"type":"MarkdownNote","pos":[710,450],"size":[315,190],"flags":{},"order":9,"mode":0,"inputs":[],"outputs":[],"properties":{"Node name for S&R":"MarkdownNote"},"widgets_values":["Z_Image_Turbo \u2022 Select matching diffusion, text encoder and VAE files. Adjust sampler settings for your weights."]}],"links":[[1,2,0,4,0,"CLIP"],[2,2,0,5,0,"CLIP"],[3,1,0,7,0,"MODEL"],[4,4,0,7,1,"CONDITIONING"],[5,5,0,7,2,"CONDITIONING"],[6,6,0,7,3,"LATENT"],[7,7,0,8,0,"LATENT"],[8,3,0,8,1,"VAE"],[9,8,0,9,0,"IMAGE"]],"groups":[],"config":{},"extra":{},"version":0.4},"Ovis_Image":{"last_node_id":10,"last_link_id":9,"nodes":[{"id":1,"type":"UNETLoader","pos":[0,0],"size":[315,190],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","links":[3],"slot_index":0}],"properties":{"Node name for S&R":"UNETLoader"},"widgets_values":["","default"]},{"id":2,"type":"CLIPLoader","pos":[0,225],"size":[315,190],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[1,2],"slot_index":0}],"properties":{"Node name for S&R":"CLIPLoader"},"widgets_values":["","ovis"]},{"id":3,"type":"VAELoader","pos":[0,450],"size":[315,190],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[{"name":"VAE","type":"VAE","links":[8],"slot_index":0}],"properties":{"Node name for S&R":"VAELoader"},"widgets_values":[""]},{"id":4,"type":"CLIPTextEncode","pos":[355,225],"size":[315,190],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":1}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[4],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":["A lighthouse above the sea at dusk, soft blue light"]},{"id":5,"type":"CLIPTextEncode","pos":[355,450],"size":[315,190],"flags":{},"order":4,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":2}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[5],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":[""]},{"id":6,"type":"EmptySD3LatentImage","pos":[0,675],"size":[315,190],"flags":{},"order":5,"mode":0,"inputs":[],"outputs":[{"name":"LATENT","type":"LATENT","links":[6],"slot_index":0}],"properties":{"Node name for S&R":"EmptySD3LatentImage"},"widgets_values":[1024,1024,1]},{"id":7,"type":"KSampler","pos":[710,0],"size":[315,420],"flags":{},"order":6,"mode":0,"inputs":[{"name":"model","type":"MODEL","link":3},{"name":"positive","type":"CONDITIONING","link":4},{"name":"negative","type":"CONDITIONING","link":5},{"name":"latent_image","type":"LATENT","link":6}],"outputs":[{"name":"LATENT","type":"LATENT","links":[7],"slot_index":0}],"properties":{"Node name for S&R":"KSampler"},"widgets_values":[42,"randomize",25,5,"euler","normal",1]},{"id":8,"type":"VAEDecode","pos":[1065,0],"size":[315,190],"flags":{},"order":7,"mode":0,"inputs":[{"name":"samples","type":"LATENT","link":7},{"name":"vae","type":"VAE","link":8}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[9],"slot_index":0}],"properties":{"Node name for S&R":"VAEDecode"},"widgets_values":[]},{"id":9,"type":"SaveImage","pos":[1065,225],"size":[315,190],"flags":{},"order":8,"mode":0,"inputs":[{"name":"images","type":"IMAGE","link":9}],"outputs":[],"properties":{"Node name for S&R":"SaveImage"},"widgets_values":["LocalLab_Ovis_Image"]},{"id":10,"type":"MarkdownNote","pos":[710,450],"size":[315,190],"flags":{},"order":9,"mode":0,"inputs":[],"outputs":[],"properties":{"Node name for S&R":"MarkdownNote"},"widgets_values":["Ovis_Image \u2022 Select matching diffusion, text encoder and VAE files. Adjust sampler settings for your weights."]}],"links":[[1,2,0,4,0,"CLIP"],[2,2,0,5,0,"CLIP"],[3,1,0,7,0,"MODEL"],[4,4,0,7,1,"CONDITIONING"],[5,5,0,7,2,"CONDITIONING"],[6,6,0,7,3,"LATENT"],[7,7,0,8,0,"LATENT"],[8,3,0,8,1,"VAE"],[9,8,0,9,0,"IMAGE"]],"groups":[],"config":{},"extra":{},"version":0.4},"Boogu_Image":{"last_node_id":10,"last_link_id":9,"nodes":[{"id":1,"type":"UNETLoader","pos":[0,0],"size":[315,190],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","links":[3],"slot_index":0}],"properties":{"Node name for S&R":"UNETLoader"},"widgets_values":["","default"]},{"id":2,"type":"CLIPLoader","pos":[0,225],"size":[315,190],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[1,2],"slot_index":0}],"properties":{"Node name for S&R":"CLIPLoader"},"widgets_values":["","boogu"]},{"id":3,"type":"VAELoader","pos":[0,450],"size":[315,190],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[{"name":"VAE","type":"VAE","links":[8],"slot_index":0}],"properties":{"Node name for S&R":"VAELoader"},"widgets_values":[""]},{"id":4,"type":"CLIPTextEncode","pos":[355,225],"size":[315,190],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":1}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[4],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":["A lighthouse above the sea at dusk, soft blue light"]},{"id":5,"type":"CLIPTextEncode","pos":[355,450],"size":[315,190],"flags":{},"order":4,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":2}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","links":[5],"slot_index":0}],"properties":{"Node name for S&R":"CLIPTextEncode"},"widgets_values":[""]},{"id":6,"type":"EmptySD3LatentImage","pos":[0,675],"size":[315,190],"flags":{},"order":5,"mode":0,"inputs":[],"outputs":[{"name":"LATENT","type":"LATENT","links":[6],"slot_index":0}],"properties":{"Node name for S&R":"EmptySD3LatentImage"},"widgets_values":[1024,1024,1]},{"id":7,"type":"KSampler","pos":[710,0],"size":[315,420],"flags":{},"order":6,"mode":0,"inputs":[{"name":"model","type":"MODEL","link":3},{"name":"positive","type":"CONDITIONING","link":4},{"name":"negative","type":"CONDITIONING","link":5},{"name":"latent_image","type":"LATENT","link":6}],"outputs":[{"name":"LATENT","type":"LATENT","links":[7],"slot_index":0}],"properties":{"Node name for S&R":"KSampler"},"widgets_values":[42,"randomize",25,4,"euler","normal",1]},{"id":8,"type":"VAEDecode","pos":[1065,0],"size":[315,190],"flags":{},"order":7,"mode":0,"inputs":[{"name":"samples","type":"LATENT","link":7},{"name":"vae","type":"VAE","link":8}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[9],"slot_index":0}],"properties":{"Node name for S&R":"VAEDecode"},"widgets_values":[]},{"id":9,"type":"SaveImage","pos":[1065,225],"size":[315,190],"flags":{},"order":8,"mode":0,"inputs":[{"name":"images","type":"IMAGE","link":9}],"outputs":[],"properties":{"Node name for S&R":"SaveImage"},"widgets_values":["LocalLab_Boogu_Image"]},{"id":10,"type":"MarkdownNote","pos":[710,450],"size":[315,190],"flags":{},"order":9,"mode":0,"inputs":[],"outputs":[],"properties":{"Node name for S&R":"MarkdownNote"},"widgets_values":["Boogu_Image \u2022 Select matching diffusion, text encoder and VAE files. Adjust sampler settings for your weights."]}],"links":[[1,2,0,4,0,"CLIP"],[2,2,0,5,0,"CLIP"],[3,1,0,7,0,"MODEL"],[4,4,0,7,1,"CONDITIONING"],[5,5,0,7,2,"CONDITIONING"],[6,6,0,7,3,"LATENT"],[7,7,0,8,0,"LATENT"],[8,3,0,8,1,"VAE"],[9,8,0,9,0,"IMAGE"]],"groups":[],"config":{},"extra":{},"version":0.4},"Kandinsky_ImageSR_2_HTP":{"last_node_id":3,"last_link_id":2,"nodes":[{"id":1,"type":"LoadImage","pos":[0,50],"size":[340,360],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[1],"slot_index":0}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["","image"]},{"id":2,"type":"KandinskyImageSR","pos":[380,50],"size":[340,360],"flags":{},"order":1,"mode":0,"inputs":[{"name":"image","type":"IMAGE","link":1}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[2],"slot_index":0}],"properties":{"Node name for S&R":"KandinskyImageSR"},"widgets_values":["","",2.0,4.0]},{"id":3,"type":"SaveImage","pos":[760,50],"size":[340,360],"flags":{},"order":2,"mode":0,"inputs":[{"name":"images","type":"IMAGE","link":2}],"outputs":[],"properties":{"Node name for S&R":"SaveImage"},"widgets_values":["ImageSR"]}],"links":[[1,1,0,2,0,"IMAGE"],[2,2,0,3,0,"IMAGE"]],"groups":[],"config":{},"extra":{},"version":0.4},"Muse_Glimmer_30B_HTP":{"last_node_id":2,"last_link_id":1,"nodes":[{"id":1,"type":"MuseGlimmerGenerate","pos":[0,50],"size":[340,360],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"STRING","type":"STRING","links":[1],"slot_index":0}],"properties":{"Node name for S&R":"MuseGlimmerGenerate"},"widgets_values":["","The lighthouse on the coast was",32]},{"id":2,"type":"PreviewAny","pos":[380,50],"size":[340,360],"flags":{},"order":1,"mode":0,"inputs":[{"name":"source","type":"STRING","link":1}],"outputs":[],"properties":{"Node name for S&R":"PreviewAny"},"widgets_values":[]}],"links":[[1,1,0,2,0,"STRING"]],"groups":[],"config":{},"extra":{},"version":0.4}},"host":{"llm_qwen3_text_gen":{"id":"3cf642ed-668c-4f97-accd-5de4086e3118","revision":0,"last_node_id":11,"last_link_id":8,"nodes":[{"id":7,"type":"TextGenerateV2","pos":[680,3370],"size":[400,300],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":7},{"name":"images.image1","type":"IMAGE","link":null},{"name":"videos.video1","type":"IMAGE","link":null},{"name":"audios.audio1","type":"AUDIO","link":null},{"name":"system_prompt","type":"STRING","link":null}],"outputs":[{"name":"generated_text","type":"STRING","links":[8]},{"name":"thinking","type":"STRING","links":null}],"properties":{"cnr_id":"comfy-core","ver":"0.14.1","Node name for S&R":"TextGenerateV2","enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65},"widgets_values":["Now ComfyUI has native LLM support, and you can use Qwen2.5 and Qwen3.0 series models",2048,"on",0.7,64,0.95,0.05,1.05,0.0,0,false,true,"auto"]},{"id":5,"type":"PreviewAny","pos":[1130,3370],"size":[520,440],"flags":{},"order":4,"mode":0,"inputs":[{"name":"source","type":"*","link":8}],"outputs":[],"properties":{"cnr_id":"comfy-core","ver":"0.14.1","Node name for S&R":"PreviewAny","enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65},"widgets_values":[null,null,null]},{"id":9,"type":"MarkdownNote","pos":[-150,3370],"size":[460,390],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["Related PR: [#12392](https://github.com/Comfy-Org/ComfyUI/pull/12392), [#12537](https://github.com/Comfy-Org/ComfyUI/pull/12537)\n## Model Links\n\n**text_encoders**\n\n- [qwen_3_4b.safetensors](https://huggingface.co/Comfy-Org/flux2-klein/resolve/main/split_files/text_encoders/qwen_3_4b.safetensors) (7.49 GB)\n\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502       \u2514\u2500\u2500 qwen_3_4b.safetensors\n```\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/Comfy-Org/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)\n"],"color":"#222","bgcolor":"#000"},{"id":8,"type":"CLIPLoader","pos":[340,3370],"size":[270,106],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[7]}],"properties":{"cnr_id":"comfy-core","ver":"0.14.1","Node name for S&R":"CLIPLoader","models":[{"name":"qwen_3_4b.safetensors","url":"https://huggingface.co/Comfy-Org/flux2-klein/resolve/main/split_files/text_encoders/qwen_3_4b.safetensors","directory":"text_encoders"}],"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65},"widgets_values":["qwen_3_4b.safetensors","ltxv","default"]},{"id":11,"type":"MarkdownNote","pos":[340,3540],"size":[260,150],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[],"title":"Supported Model","properties":{},"widgets_values":["For Qwen 3.0, ComfyUI only supports the 4B model at the moment (2026/3)."],"color":"#222","bgcolor":"#000"}],"links":[[7,8,0,7,0,"CLIP"],[8,7,0,5,0,"STRING"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.6391667353021712,"offset":[501.0838555524859,-2673.6533922932113]},"frontendVersion":"1.39.19","workflowRendererVersion":"LG","VHS_latentpreview":false,"VHS_latentpreviewrate":0,"VHS_MetadataImage":true,"VHS_KeepIntermediate":true},"version":0.4},"llm_gemma4_text_gen":{"id":"6a7153c2-a483-48c6-bddf-7a3884dee602","revision":0,"last_node_id":9,"last_link_id":8,"nodes":[{"id":3,"type":"CLIPLoader","pos":[10,270],"size":[370,150],"flags":{},"order":0,"mode":0,"showAdvanced":false,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[2]}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"CLIPLoader","models":[{"name":"gemma4_e4b_it_int8_convrot.safetensors","url":"https://huggingface.co/Comfy-Org/gemma-4/resolve/main/text_encoders/gemma4_e4b_it_int8_convrot.safetensors","directory":"text_encoders"}]},"widgets_values":["gemma4_e4b_it_int8_convrot.safetensors","stable_diffusion","default"]},{"id":5,"type":"LoadAudio","pos":[100,870],"size":[290,160],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"AUDIO","type":"AUDIO","links":[8]}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"LoadAudio"},"widgets_values":["long_demo.mp3",null,null]},{"id":2,"type":"LoadImage","pos":[10,480],"size":[380,340],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[7]},{"name":"MASK","type":"MASK","links":null}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"LoadImage"},"widgets_values":["the_lily_veil.png","image"]},{"id":4,"type":"PreviewAny","pos":[970,270],"size":[560,660],"flags":{"collapsed":false},"order":8,"mode":0,"inputs":[{"name":"source","type":"*","link":3}],"outputs":[{"name":"STRING","type":"STRING","links":null}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"PreviewAny"},"widgets_values":[null,null,null]},{"id":1,"type":"TextGenerateV2","pos":[520,270],"size":[400,562.65625],"flags":{},"order":6,"mode":0,"showAdvanced":true,"inputs":[{"name":"clip","type":"CLIP","link":2},{"name":"images.image1","type":"IMAGE","link":7},{"name":"images.image2","type":"IMAGE","link":null},{"name":"videos.video1","type":"IMAGE","link":null},{"name":"audios.audio1","type":"AUDIO","link":8},{"name":"audios.audio2","type":"AUDIO","link":null},{"name":"system_prompt","type":"STRING","link":null}],"outputs":[{"name":"generated_text","type":"STRING","links":[3]},{"name":"thinking","type":"STRING","links":null}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"TextGenerateV2"},"widgets_values":["Describe the image, and transcribe the audio",2048,"on",0.7,64,0.95,0.05,1.05,0,0,false,true,"auto"]},{"id":6,"type":"LoadVideo","pos":[40,1140],"size":[290,392],"flags":{},"order":3,"mode":0,"inputs":[],"outputs":[{"name":"VIDEO","type":"VIDEO","links":[5]}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"LoadVideo"},"widgets_values":["video_wan_vace_inpainting_input_video.mp4","image"]},{"id":7,"type":"GetVideoComponents","pos":[410,1140],"size":[230,100],"flags":{},"order":7,"mode":0,"inputs":[{"name":"video","type":"VIDEO","link":5}],"outputs":[{"name":"images","type":"IMAGE","links":[]},{"name":"audio","type":"AUDIO","links":null},{"name":"fps","type":"FLOAT","links":null}],"properties":{"cnr_id":"comfy-core","ver":"0.21.0","Node name for S&R":"GetVideoComponents"},"widgets_values":[]},{"id":8,"type":"MarkdownNote","pos":[-710,270],"size":[640,674.96875],"flags":{},"order":4,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["Related PR: [#13376](https://github.com/Comfy-Org/ComfyUI/pull/13376)\n\n## Model Links\n\n- [Hugging Face:Comfy-Org/gemma-4](https://huggingface.co/Comfy-Org/gemma-4)\n- [ModelScope:Comfy-Org/gemma-4](https://modelscope.cn/models/Comfy-Org/gemma-4)\n\n**text_encoders**\n\n- [gemma4_e4b_it_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/gemma-4/resolve/main/text_encoders/gemma4_e4b_it_int8_convrot.safetensors) (8.09 GB)\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502       \u2514\u2500\u2500 gemma4_e4b_it_int8_convrot.safetensors\n```\n\n---\n* Other model weights: https://huggingface.co/Comfy-Org/gemma-4/tree/main/text_encoders\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/comfyanonymous/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)\n"],"color":"#222","bgcolor":"#000"},{"id":9,"type":"MarkdownNote","pos":[-730,1020],"size":[660,600],"flags":{},"order":5,"mode":0,"inputs":[],"outputs":[],"title":"Gemma4 Core Capabilities","properties":{},"widgets_values":["**Core Capabilities**\n\n[Gemma 4](https://huggingface.co/google/gemma-4-E2B-it) models handle a broad range of tasks across text, vision, and audio. Key capabilities include:\n\n+   **Thinking** \u2013 Built-in reasoning mode that lets the model think step-by-step before answering.\n+   **Long Context** \u2013 Context windows of up to 128K tokens (E2B/E4B) and 256K tokens (26B A4B/31B).\n+   **Image Understanding** \u2013 Object detection, Document/PDF parsing, screen and UI understanding, chart comprehension, OCR (including multilingual), handwriting recognition, and pointing. Images can be processed at variable aspect ratios and resolutions.\n+   **Video Understanding** \u2013 Analyze video by processing sequences of frames.\n+   **Interleaved Multimodal Input** \u2013 Freely mix text and images in any order within a single prompt.\n+   **Function Calling** \u2013 Native support for structured tool use, enabling agentic workflows.\n+   **Coding** \u2013 Code generation, completion, and correction.\n+   **Multilingual** \u2013 Out-of-the-box support for 35+ languages, pre-trained on 140+ languages.\n+   **Audio** (E2B and E4B only) \u2013 Automatic speech recognition (ASR) and speech-to-translated-text translation across multiple languages.\n"],"color":"#222","bgcolor":"#000"}],"links":[[2,3,0,1,0,"CLIP"],[3,1,0,4,0,"STRING"],[5,6,0,7,0,"VIDEO"],[7,2,0,1,1,"IMAGE"],[8,5,0,1,4,"AUDIO"]],"groups":[{"id":1,"title":"Video Input Example","bounding":[30,1070,660,500],"color":"#3f789e","flags":{}}],"config":{},"extra":{"ds":{"scale":0.25392770255200803,"offset":[1710.5226325043593,1195.667376097804]},"frontendVersion":"1.43.18"},"version":0.4},"llm_qwen3vl_text_gen":{"id":"11c31764-20a2-468e-846a-c4fa6abe0433","revision":0,"last_node_id":10,"last_link_id":7,"nodes":[{"id":5,"type":"CLIPLoader","pos":[470,190],"size":[520,190],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[5]}],"properties":{"Node name for S&R":"CLIPLoader","cnr_id":"comfy-core","ver":"0.25.0","models":[{"name":"qwen3vl_8b_int8_convrot.safetensors","url":"https://huggingface.co/Comfy-Org/Qwen3-VL/resolve/main/text_encoders/qwen3vl_8b_int8_convrot.safetensors","directory":"text_encoders"}]},"widgets_values":["qwen3vl_8b_int8_convrot.safetensors","stable_diffusion","default"],"widgets_values_named":{"clip_name":"qwen3vl_8b_int8_convrot.safetensors","type":"stable_diffusion","device":"default"}},{"id":7,"type":"PreviewAny","pos":[1610,190],"size":[590,560],"flags":{},"order":4,"mode":0,"inputs":[{"name":"source","type":"*","link":7}],"outputs":[{"name":"STRING","type":"STRING","links":null}],"properties":{"Node name for S&R":"PreviewAny","cnr_id":"comfy-core","ver":"0.25.0"},"widgets_values":[],"widgets_values_named":{}},{"id":8,"type":"LoadImage","pos":[470,450],"size":[520,550],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[6]},{"name":"MASK","type":"MASK","links":null}],"properties":{"Node name for S&R":"LoadImage","cnr_id":"comfy-core","ver":"0.25.0"},"widgets_values":["example.png","image"],"widgets_values_named":{"image":"example.png","upload":"image"}},{"id":9,"type":"MarkdownNote","pos":[-150,190],"size":[570,820],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["**Input Assets**\n- [example.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/example.png) \u2014 required workflow input (`input/example.png`)\n\n- [#14298](https://github.com/Comfy-Org/ComfyUI/pull/14298)\n\n## Model Links\n\n- [Hugging Face:Comfy-Org/Qwen3-VL](https://huggingface.co/Comfy-Org/Qwen3-VL)\n\n**ModelScope mirrors** (alternative repo location)\n\n- [ModelScope:Comfy-Org/Qwen3-VL](https://modelscope.cn/models/Comfy-Org/Qwen3-VL)\n\n**text_encoders**\n\n- [qwen3vl_8b_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/Qwen3-VL/resolve/main/text_encoders/qwen3vl_8b_int8_convrot.safetensors) (9.35 GB)\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502       \u2514\u2500\u2500 qwen3vl_8b_int8_convrot.safetensors\n```\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/comfyanonymous/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)\n"],"widgets_values_named":{"text":"**Input Assets**\n- [example.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/example.png) \u2014 required workflow input (`input/example.png`)\n\n- [#14298](https://github.com/Comfy-Org/ComfyUI/pull/14298)\n\n## Model Links\n\n- [Hugging Face:Comfy-Org/Qwen3-VL](https://huggingface.co/Comfy-Org/Qwen3-VL)\n\n**ModelScope mirrors** (alternative repo location)\n\n- [ModelScope:Comfy-Org/Qwen3-VL](https://modelscope.cn/models/Comfy-Org/Qwen3-VL)\n\n**text_encoders**\n\n- [qwen3vl_8b_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/Qwen3-VL/resolve/main/text_encoders/qwen3vl_8b_int8_convrot.safetensors) (9.35 GB)\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502       \u2514\u2500\u2500 qwen3vl_8b_int8_convrot.safetensors\n```\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/comfyanonymous/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)\n"},"color":"#222","bgcolor":"#000"},{"id":10,"type":"TextGenerateV2","pos":[1100,200],"size":[400,476],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":5},{"name":"images.image1","shape":7,"type":"IMAGE","link":6},{"name":"images.image2","shape":7,"type":"IMAGE","link":null},{"name":"videos.video1","shape":7,"type":"IMAGE","link":null},{"name":"audios.audio1","shape":7,"type":"AUDIO","link":null},{"name":"system_prompt","shape":7,"type":"STRING","link":null}],"outputs":[{"name":"generated_text","type":"STRING","links":[7]},{"name":"thinking","type":"STRING","links":null}],"properties":{"Node name for S&R":"TextGenerateV2"},"widgets_values":["what's in the images",512,"on",0.7,64,0.95,0.05,1.05,0,0,false,true,"auto"],"widgets_values_named":{"prompt":"what's in the images","max_length":512,"sampling_mode":"on","sampling_mode.temperature":0.7,"sampling_mode.top_k":64,"sampling_mode.top_p":0.95,"sampling_mode.min_p":0.05,"sampling_mode.repetition_penalty":1.05,"sampling_mode.presence_penalty":0,"sampling_mode.seed":0,"thinking":false,"use_default_template":true,"mtp":"auto"}}],"links":[[5,5,0,10,0,"CLIP"],[6,8,0,10,1,"IMAGE"],[7,10,0,7,0,"STRING"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.39658169337787746,"offset":[1092.662154695437,716.9945996853813]},"frontendVersion":"1.57.6","VHS_latentpreview":false,"VHS_latentpreviewrate":0,"VHS_MetadataImage":true,"VHS_KeepIntermediate":true},"version":0.4},"llm_qwen3_5_text_gen":{"id":"a3b7ba33-76af-48e2-906b-211db01b1bb9","revision":0,"last_node_id":6,"last_link_id":3,"nodes":[{"id":1,"type":"CLIPLoader","pos":[-820.0000811524385,3579.99989518941],"size":[430,150],"flags":{},"order":0,"mode":0,"showAdvanced":false,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[1]}],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"CLIPLoader","models":[{"name":"qwen3.5_9b_w4a8_gptq.safetensors","url":"https://huggingface.co/Comfy-Org/Qwen3.5/resolve/main/text_encoders/qwen3.5_9b_w4a8_gptq.safetensors","directory":"text_encoders"}]},"widgets_values":["qwen3.5_9b_w4a8_gptq.safetensors","stable_diffusion","default"]},{"id":2,"type":"LoadImage","pos":[-810.0000738820444,3819.999892124373],"size":[420,370],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[2]},{"name":"MASK","type":"MASK","links":null}],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"LoadImage"},"widgets_values":["man_with_red_hat.png","image"]},{"id":3,"type":"TextGenerateV2","pos":[-310,3580],"size":[430,482.65625],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":1},{"name":"images.image1","type":"IMAGE","link":2},{"name":"images.image2","type":"IMAGE","link":null},{"name":"videos.video1","type":"IMAGE","link":null},{"name":"audios.audio1","type":"AUDIO","link":null},{"name":"system_prompt","type":"STRING","link":null}],"outputs":[{"name":"generated_text","type":"STRING","links":[3]},{"name":"thinking","type":"STRING","links":null}],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"TextGenerateV2"},"widgets_values":["Describe this image in extreme detail, including subject appearance, clothing, pose, expression, background elements, lighting, camera angle, composition, color palette, and overall aesthetic style. Use precise, descriptive language suitable for AI image generation prompts. Do not use vague terms. Only return the prompts itself. Focus on 90s retro tech aesthetic and photorealistic quality.",256,"on",0.7,64,0.95,0.05,1.05,0,0,false,true,"auto"]},{"id":4,"type":"PreviewAny","pos":[179.99985675588255,3579.99989518941],"size":[500,600],"flags":{},"order":4,"mode":0,"inputs":[{"name":"source","type":"*","link":3}],"outputs":[],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"PreviewAny"},"widgets_values":[null,null,null]},{"id":6,"type":"MarkdownNote","pos":[-1420,3580],"size":[560,680],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["Related PR: https://github.com/Comfy-Org/ComfyUI/pull/12771\n## Model Links\n\n- [Hugging Face:Comfy-Org/Qwen3.5](https://huggingface.co/Comfy-Org/Qwen3.5)\n- [ModelScope:Comfy-Org/Qwen3.5](https://modelscope.cn/models/Comfy-Org/Qwen3.5)\n\n**text_encoders**\n\n- [qwen3.5_9b_w4a8_gptq.safetensors](https://huggingface.co/Comfy-Org/Qwen3.5/resolve/main/text_encoders/qwen3.5_9b_w4a8_gptq.safetensors) (7.34 GB)\n\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502       \u2514\u2500\u2500 qwen3.5_9b_w4a8_gptq.safetensors\n```\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/comfyanonymous/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)\n"],"color":"#222","bgcolor":"#000"}],"links":[[1,1,0,3,0,"CLIP"],[2,2,0,3,1,"IMAGE"],[3,3,0,4,0,"STRING"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.637255983510033,"offset":[1670.5994309815867,-3061.81244596459]},"frontendVersion":"1.42.8","VHS_latentpreview":false,"VHS_latentpreviewrate":0,"VHS_MetadataImage":true,"VHS_KeepIntermediate":true},"version":0.4},"api_topaz_image_enhance_wonder4":{"id":"cda934e1-5fac-49e9-8da3-73e91c3c41ec","revision":0,"last_node_id":7,"last_link_id":8,"nodes":[{"id":1,"type":"LoadImage","pos":[-974.0016132778537,1566.1140654894616],"size":[410.7603866832164,526.175903695124],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[1,4,7]},{"name":"MASK","type":"MASK","links":[]}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["topaz_wonder4_collage_lowres.png","image"],"widgets_values_named":{"image":"topaz_wonder4_collage_lowres.png","upload":"image"}},{"id":2,"type":"TopazImageEnhanceV2","pos":[-515.2412265946373,1566.1140654894616],"size":[400,106],"flags":{},"order":4,"mode":0,"showAdvanced":true,"inputs":[{"name":"image","type":"IMAGE","link":1},{"name":"output_width","shape":7,"type":"INT","widget":{"name":"output_width"},"link":2},{"name":"output_height","shape":7,"type":"INT","widget":{"name":"output_height"},"link":3}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[6]}],"properties":{"Node name for S&R":"TopazImageEnhanceV2"},"widgets_values":["Wonder 4",0,0],"widgets_values_named":{"model":"Wonder 4","output_width":0,"output_height":0},"color":"#432","bgcolor":"#653"},{"id":3,"type":"ImageScaleBy","pos":[-461.46380111337453,1975.1225707586636],"size":[270,82],"flags":{},"order":2,"mode":0,"inputs":[{"name":"image","type":"IMAGE","link":4}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[5]}],"properties":{"Node name for S&R":"ImageScaleBy"},"widgets_values":["nearest-exact",2],"widgets_values_named":{"upscale_method":"nearest-exact","scale_by":2},"color":"#322","bgcolor":"#533"},{"id":4,"type":"GetImageSize","pos":[-463.87373489260676,1848.7056716977181],"size":[268.96622216789973,73.97565349916178],"flags":{},"order":3,"mode":0,"inputs":[{"name":"image","type":"IMAGE","link":5}],"outputs":[{"name":"width","type":"INT","links":[2]},{"name":"height","type":"INT","links":[3]},{"name":"batch_size","type":"INT","links":[]}],"properties":{"Node name for S&R":"GetImageSize"}},{"id":5,"type":"SaveImageAdvanced","pos":[-67.24122659463728,1566.1140654894616],"size":[503.13990351753694,498.23242973804986],"flags":{},"order":5,"mode":0,"inputs":[{"name":"images","type":"IMAGE","link":6}],"outputs":[{"name":"images","type":"IMAGE","links":[8]}],"properties":{},"widgets_values":["api_topaz_image_enhance_wonder4","png","8-bit","sRGB"],"widgets_values_named":{"filename_prefix":"api_topaz_image_enhance_wonder4","format":"png","format.bit_depth":"8-bit","format.input_color_space":"sRGB"}},{"id":6,"type":"ImageCompare","pos":[483.89867692289954,1566.1140654894616],"size":[469.66320080407945,506.66329967565093],"flags":{},"order":6,"mode":0,"inputs":[{"name":"image_a","shape":7,"type":"IMAGE","link":7},{"name":"image_b","shape":7,"type":"IMAGE","link":8}],"outputs":[],"properties":{"Node name for S&R":"ImageCompare"},"widgets_values":[["",""]],"widgets_values_named":{"compare_view":["",""]}},{"id":7,"type":"MarkdownNote","pos":[-1679.0103789273157,1561.1460386314257],"size":[620.9812524354631,629.6076024695928],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["## Topaz Wonder 4: Image Upscale\n\n**Bring a small, soft image back.** Wonder 4 rebuilds plausible detail instead of stretching pixels, so a soft, lightly compressed copy returns clean at 2 to 6 times its size.\n\n---\n\n### What this graph does\n\n1. **Load Image**: the small, soft source. The bundled demo is a 512 x 512, lightly compressed copy of a 1024 x 1024 paper-collage image.\n2. **Image Scale By**: sets the target. `scale_by` 2 means twice the input, so the demo comes back at the original 1024 x 1024.\n3. **Image Size**: reads that scaled size and passes it to the node as `output_width` and `output_height`.\n4. **Topaz Image Enhance** with `model` set to `Wonder 4`: upscales to the target size.\n5. **Save Image (Advanced)** writes the result, **Compare Images** shows the soft input next to it.\n\n---\n\n### Controls\n\n| Control | What it does |\n|---|---|\n| `model` | `Wonder 4` is a single pass at the target size. `Wonder 3.5` and `Bloom 2` add their own settings, such as Low / Medium / High enhancement or a prompt |\n| `scale_by` | Upscale factor: 1x to 6x on Wonder 4 and Wonder 3.5, up to 12x on Bloom 2 |\n| `output_width` / `output_height` | Filled here from Image Size. Zero means automatic |\n| `filename_prefix` | Where the result lands in the output folder |\n\nWonder keeps the source aspect ratio: when the requested width and height disagree, the larger scale wins and the output is bigger than asked. The node accepts up to 179 megapixels and 32000 pixels per side, and it downscales the input to about 16 megapixels before sending it.\n\n### When Wonder 4 fits\n\nBuilt for small, medium, soft, noisy or compressed images: old scans, screenshots, AI thumbnails, phone crops. A graphic, textured image is a good test, since torn edges, seams and flat color fields show at once whether the model invents detail or keeps the original. For an already sharp, high resolution photo a precision upscaler keeps more of the original.\n"],"widgets_values_named":{"text":"## Topaz Wonder 4: Image Upscale\n\n**Bring a small, soft image back.** Wonder 4 rebuilds plausible detail instead of stretching pixels, so a soft, lightly compressed copy returns clean at 2 to 6 times its size.\n\n---\n\n### What this graph does\n\n1. **Load Image**: the small, soft source. The bundled demo is a 512 x 512, lightly compressed copy of a 1024 x 1024 paper-collage image.\n2. **Image Scale By**: sets the target. `scale_by` 2 means twice the input, so the demo comes back at the original 1024 x 1024.\n3. **Image Size**: reads that scaled size and passes it to the node as `output_width` and `output_height`.\n4. **Topaz Image Enhance** with `model` set to `Wonder 4`: upscales to the target size.\n5. **Save Image (Advanced)** writes the result, **Compare Images** shows the soft input next to it.\n\n---\n\n### Controls\n\n| Control | What it does |\n|---|---|\n| `model` | `Wonder 4` is a single pass at the target size. `Wonder 3.5` and `Bloom 2` add their own settings, such as Low / Medium / High enhancement or a prompt |\n| `scale_by` | Upscale factor: 1x to 6x on Wonder 4 and Wonder 3.5, up to 12x on Bloom 2 |\n| `output_width` / `output_height` | Filled here from Image Size. Zero means automatic |\n| `filename_prefix` | Where the result lands in the output folder |\n\nWonder keeps the source aspect ratio: when the requested width and height disagree, the larger scale wins and the output is bigger than asked. The node accepts up to 179 megapixels and 32000 pixels per side, and it downscales the input to about 16 megapixels before sending it.\n\n### When Wonder 4 fits\n\nBuilt for small, medium, soft, noisy or compressed images: old scans, screenshots, AI thumbnails, phone crops. A graphic, textured image is a good test, since torn edges, seams and flat color fields show at once whether the model invents detail or keeps the original. For an already sharp, high resolution photo a precision upscaler keeps more of the original.\n"},"color":"#222","bgcolor":"#000"}],"links":[[4,1,0,3,0,"IMAGE"],[5,3,0,4,0,"IMAGE"],[7,1,0,6,0,"IMAGE"],[8,5,0,6,1,"IMAGE"],[1,1,0,2,0,"IMAGE"],[2,4,0,2,1,"INT"],[3,4,1,2,2,"INT"],[6,2,0,5,0,"IMAGE"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.48616908261366126,"offset":[1789.4267317195702,-968.2895784730329]},"frontendVersion":"1.57.6"},"version":0.4},"api_seedance2_6_flash_r2v":{"id":"4a99947c-12ba-49ef-ba7e-d5151f284630","revision":0,"last_node_id":50,"last_link_id":6,"nodes":[{"id":21,"type":"LoadImage","pos":[0,0],"size":[330,370],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[1]},{"name":"MASK","type":"MASK","links":[]}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["mouse_gym_turnaround.png","image"],"widgets_values_named":{"image":"mouse_gym_turnaround.png","upload":"image"}},{"id":22,"type":"LoadImage","pos":[370,0],"size":[330,370],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[2]},{"name":"MASK","type":"MASK","links":[]}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["mouse_gym_den.png","image"],"widgets_values_named":{"image":"mouse_gym_den.png","upload":"image"}},{"id":23,"type":"LoadImage","pos":[740,0],"size":[330,370],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[3]},{"name":"MASK","type":"MASK","links":[]}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["mouse_gym_kitchen_floor.png","image"],"widgets_values_named":{"image":"mouse_gym_kitchen_floor.png","upload":"image"}},{"id":24,"type":"LoadImage","pos":[0,450],"size":[330,370],"flags":{},"order":3,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[4]},{"name":"MASK","type":"MASK","links":[]}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["mouse_gym_prop.png","image"],"widgets_values_named":{"image":"mouse_gym_prop.png","upload":"image"}},{"id":27,"type":"LoadImage","pos":[370,450],"size":[330,370],"flags":{},"order":4,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[6]},{"name":"MASK","type":"MASK","links":[]}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["mouse_gym_beats.png","image"],"widgets_values_named":{"image":"mouse_gym_beats.png","upload":"image"}},{"id":25,"type":"ByteDance2ReferenceNodeV2","pos":[1130,0],"size":[610,850],"flags":{},"order":5,"mode":0,"inputs":[{"name":"model.reference_images.image_1","shape":7,"type":"IMAGE","link":1},{"name":"model.reference_images.image_2","shape":7,"type":"IMAGE","link":2},{"name":"model.reference_images.image_3","shape":7,"type":"IMAGE","link":3},{"name":"model.reference_images.image_4","shape":7,"type":"IMAGE","link":4},{"name":"model.reference_images.image_5","shape":7,"type":"IMAGE","link":6},{"name":"model.reference_images.image_6","shape":7,"type":"IMAGE","link":null},{"name":"model.reference_videos.video_1","shape":7,"type":"VIDEO","link":null},{"name":"model.reference_audios.audio_1","shape":7,"type":"AUDIO","link":null},{"name":"model.reference_assets.asset_1","shape":7,"type":"STRING","link":null}],"outputs":[{"name":"VIDEO","type":"VIDEO","links":[5]},{"name":"draft_task_id","type":"STRING","links":null}],"properties":{"Node name for S&R":"ByteDance2ReferenceNodeV2"},"widgets_values":["Seedance 2.6 Flash","Eight-second cinematic miniature comedy at midnight. One athletic mouse throughout, full-color tactile fur and fabric. @image1 is one character seen from three angles. @image2 is his private bedroom deep INSIDE the wall. @image3 is a separate vast human kitchen OUTSIDE the wall. Only a narrow, dark tunnel connects them. @image4 is the mousetrap gym on the kitchen floor. Follow @image5 for action order only. Animate freely between poses, one full-screen shot at a time. No drawings, panels, text or studio backgrounds.\n\n0\u20131.6s: Inside the warm den. A paw shoots out of the duvet to slap the ringing clock. Quick cut to the mouse brushing his teeth at the basin, suds flying.\n1.6\u20133.3s: He runs right INTO the tunnel. Hard cut to floor level in the moonlit kitchen. His nose peeks OUT of the black mousehole at the left baseboard, then his whole body and tail squeeze through. Track right as he sprints past a giant chair leg. The bedroom stays hidden behind the wall.\n3.3\u20135.9s: He slides onto his back under the raised bar. Side view, both paws gripping the crossbar. He lowers and pushes it up twice against the fixed spring, arms trembling, cheeks puffed. Cheese stays on the right.\n5.9\u20138s: Bar locks open. He rolls up, lifts the cheese with both paws and sits on the board edge, feet swinging. Full body in frame as he takes a big bite and grins with eyes closed. Dark kitchen behind him.\n\nSync alarm, brushing, footfalls, two spring squeaks and a crisp crunch. No dialogue or music.","720p","16:9",8,true,"reference","mp4",true,false,26122338,"fixed",false],"widgets_values_named":{"model":"Seedance 2.6 Flash","model.prompt":"Eight-second cinematic miniature comedy at midnight. One athletic mouse throughout, full-color tactile fur and fabric. @image1 is one character seen from three angles. @image2 is his private bedroom deep INSIDE the wall. @image3 is a separate vast human kitchen OUTSIDE the wall. Only a narrow, dark tunnel connects them. @image4 is the mousetrap gym on the kitchen floor. Follow @image5 for action order only. Animate freely between poses, one full-screen shot at a time. No drawings, panels, text or studio backgrounds.\n\n0\u20131.6s: Inside the warm den. A paw shoots out of the duvet to slap the ringing clock. Quick cut to the mouse brushing his teeth at the basin, suds flying.\n1.6\u20133.3s: He runs right INTO the tunnel. Hard cut to floor level in the moonlit kitchen. His nose peeks OUT of the black mousehole at the left baseboard, then his whole body and tail squeeze through. Track right as he sprints past a giant chair leg. The bedroom stays hidden behind the wall.\n3.3\u20135.9s: He slides onto his back under the raised bar. Side view, both paws gripping the crossbar. He lowers and pushes it up twice against the fixed spring, arms trembling, cheeks puffed. Cheese stays on the right.\n5.9\u20138s: Bar locks open. He rolls up, lifts the cheese with both paws and sits on the board edge, feet swinging. Full body in frame as he takes a big bite and grins with eyes closed. Dark kitchen behind him.\n\nSync alarm, brushing, footfalls, two spring squeaks and a crisp crunch. No dialogue or music.","model.resolution":"720p","model.ratio":"16:9","model.duration":8,"model.generate_audio":true,"model.task_type":"reference","model.output_format":"mp4","model.auto_downscale":true,"model.auto_upscale":false,"seed":26122338,"control_after_generate":"fixed","watermark":false}},{"id":26,"type":"SaveVideo","pos":[1800,0],"size":[600,470],"flags":{},"order":6,"mode":0,"inputs":[{"name":"video","type":"VIDEO","link":5}],"outputs":[{"name":"video","type":"VIDEO","links":null}],"properties":{},"widgets_values":["video/api_seedance2_6_flash_r2v","auto","auto"],"widgets_values_named":{"filename_prefix":"video/api_seedance2_6_flash_r2v","format":"auto","codec":"auto"}},{"id":50,"type":"MarkdownNote","pos":[-540,0],"size":[450,310],"flags":{},"order":7,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["## Seedance 2.6 Flash references\n\n**Input Assets**\n- @image1 [mouse_gym_turnaround.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_turnaround.png) \u2014 character\n- @image2 [mouse_gym_den.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_den.png) \u2014 environment 1\n- @image3 [mouse_gym_kitchen_floor.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_kitchen_floor.png) \u2014 environment 2\n- @image4 [mouse_gym_prop.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_prop.png) \u2014 prop\n- @image5 [mouse_gym_beats.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_beats.png) \u2014 storyboard\n\nIn **reference** mode, image numbers follow the input connections. Keep each reference on its assigned input when replacing files.\n\nDefaults are 720p, 16:9, 8 seconds and audio on."],"widgets_values_named":{"text":"## Seedance 2.6 Flash references\n\n**Input Assets**\n- @image1 [mouse_gym_turnaround.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_turnaround.png) \u2014 character\n- @image2 [mouse_gym_den.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_den.png) \u2014 environment 1\n- @image3 [mouse_gym_kitchen_floor.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_kitchen_floor.png) \u2014 environment 2\n- @image4 [mouse_gym_prop.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_prop.png) \u2014 prop\n- @image5 [mouse_gym_beats.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/mouse_gym_beats.png) \u2014 storyboard\n\nIn **reference** mode, image numbers follow the input connections. Keep each reference on its assigned input when replacing files.\n\nDefaults are 720p, 16:9, 8 seconds and audio on."},"color":"#222","bgcolor":"#000"}],"links":[[1,21,0,25,0,"IMAGE"],[2,22,0,25,1,"IMAGE"],[3,23,0,25,2,"IMAGE"],[4,24,0,25,3,"IMAGE"],[6,27,0,25,4,"IMAGE"],[5,25,0,26,0,"VIDEO"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.56,"offset":[610,145]}},"version":0.4,"last_group_id":3},"api_seedance2_6_flash_i2v":{"id":"42b949db-d4b5-45e3-8d10-0b7543b2effe","revision":0,"last_node_id":51,"last_link_id":34,"nodes":[{"id":41,"type":"LoadImage","pos":[0,0],"size":[330,370],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[33]},{"name":"MASK","type":"MASK","links":null}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["porch_morning.png","image"],"widgets_values_named":{"image":"porch_morning.png","upload":"image"},"title":"First frame \u00b7 Morning visit"},{"id":51,"type":"LoadImage","pos":[0,410],"size":[330,370],"flags":{},"order":1,"mode":0,"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[34]},{"name":"MASK","type":"MASK","links":null}],"properties":{"Node name for S&R":"LoadImage"},"widgets_values":["porch_sneeze.png","image"],"widgets_values_named":{"image":"porch_sneeze.png","upload":"image"},"title":"Last frame \u00b7 After the sneeze"},{"id":38,"type":"ByteDance2FirstLastFrameNode","pos":[390,0],"size":[620,810],"flags":{},"order":2,"mode":0,"inputs":[{"name":"first_frame","shape":7,"type":"IMAGE","link":33},{"name":"last_frame","shape":7,"type":"IMAGE","link":34}],"outputs":[{"name":"VIDEO","type":"VIDEO","links":[29]},{"name":"draft_task_id","type":"STRING","links":null}],"properties":{"Node name for S&R":"ByteDance2FirstLastFrameNode"},"widgets_values":["Seedance 2.6 Flash","Five seconds of understated British stop-motion comedy. A single locked wide view of the porch at dawn just after rain. Start from the supplied opening. Two badgers are casually chatting, folded umbrellas resting tip down on wet stones. The sleepy hedgehog pushes the door wider and steps outside. His nose twitches, head tilts back for a long audible intake of breath. ONLY NOW both badgers notice, eyes widening. In a flash they step apart and swing their folded umbrellas from vertical to horizontal. Two pops as the clean black canopies snap open sideways between the badgers and the hedgehog. The two onlookers duck inside and pull the door shut behind him. At three and a half seconds he bends double with one loud ACHOO! A single sudden spray of pale quills flies sideways from his back, sticking into the inward facing black fabric with a sharp patter. He rubs his nose in embarrassed silence. Settle into the supplied final image. Crisp physical actions, no cuts. Morning birds, inhalation, umbrella pops, door slam, sneeze, patter. No music, dialogue or text.","720p",5,true,"mp4",26122307,"fixed",false,"",""],"widgets_values_named":{"model":"Seedance 2.6 Flash","model.prompt":"Five seconds of understated British stop-motion comedy. A single locked wide view of the porch at dawn just after rain. Start from the supplied opening. Two badgers are casually chatting, folded umbrellas resting tip down on wet stones. The sleepy hedgehog pushes the door wider and steps outside. His nose twitches, head tilts back for a long audible intake of breath. ONLY NOW both badgers notice, eyes widening. In a flash they step apart and swing their folded umbrellas from vertical to horizontal. Two pops as the clean black canopies snap open sideways between the badgers and the hedgehog. The two onlookers duck inside and pull the door shut behind him. At three and a half seconds he bends double with one loud ACHOO! A single sudden spray of pale quills flies sideways from his back, sticking into the inward facing black fabric with a sharp patter. He rubs his nose in embarrassed silence. Settle into the supplied final image. Crisp physical actions, no cuts. Morning birds, inhalation, umbrella pops, door slam, sneeze, patter. No music, dialogue or text.","model.resolution":"720p","model.duration":5,"model.generate_audio":true,"model.output_format":"mp4","seed":26122307,"control_after_generate":"fixed","watermark":false,"first_frame_asset_id":"","last_frame_asset_id":""}},{"id":16,"type":"SaveVideo","pos":[1060,0],"size":[600,470],"flags":{},"order":3,"mode":0,"inputs":[{"name":"video","type":"VIDEO","link":29}],"outputs":[{"name":"video","type":"VIDEO","links":null}],"properties":{},"widgets_values":["video/api_seedance2_6_flash_i2v","auto","auto"],"widgets_values_named":{"filename_prefix":"video/api_seedance2_6_flash_i2v","format":"auto","codec":"auto"}},{"id":50,"type":"MarkdownNote","pos":[-540,0],"size":[440,240],"flags":{},"order":4,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["## Seedance 2.6 Flash\n\n**Input Assets**\n- [porch_morning.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/porch_morning.png) \u2014 first frame\n- [porch_sneeze.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/porch_sneeze.png) \u2014 optional last frame\n\nThe first frame sets the aspect ratio. Disconnect the optional last frame to leave the ending open.\n\nSelect 720p or 1080p. Defaults are 720p, 5 seconds and audio on."],"widgets_values_named":{"text":"## Seedance 2.6 Flash\n\n**Input Assets**\n- [porch_morning.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/porch_morning.png) \u2014 first frame\n- [porch_sneeze.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/porch_sneeze.png) \u2014 optional last frame\n\nThe first frame sets the aspect ratio. Disconnect the optional last frame to leave the ending open.\n\nSelect 720p or 1080p. Defaults are 720p, 5 seconds and audio on."},"color":"#222","bgcolor":"#000"}],"links":[[29,38,0,16,0,"VIDEO"],[33,41,0,38,0,"IMAGE"],[34,51,0,38,1,"IMAGE"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.65,"offset":[610,145]}},"version":0.4},"api_seedance2_6_flash_t2v":{"id":"66786bf9-6881-5656-85da-03db027ed956","revision":0,"last_node_id":4,"last_link_id":2,"nodes":[{"id":3,"type":"ByteDance2TextToVideoNode","pos":[0,0],"size":[580,650],"flags":{},"order":0,"mode":0,"inputs":[],"outputs":[{"name":"VIDEO","type":"VIDEO","links":[2]},{"name":"draft_task_id","type":"STRING","links":null}],"properties":{"Node name for S&R":"ByteDance2TextToVideoNode"},"widgets_values":["Seedance 2.6 Flash","Eight-second photoreal cinematic western comedy, two adult cowboys facing each other ten paces apart on an empty dusty frontier street at golden hour. One wears a cream hat and brown coat, the other a black hat and dark vest. Wide symmetrical standoff, tumbleweed rolling between them. Rapid close-ups of narrowed eyes, fingers twitching beside leather hip pouches. Wind falls silent. On a single beat BOTH men whip chunky vintage instant film CAMERAS from their pouches, raise the cameras to their eyes and photograph one another. Wide side view captures both flashes simultaneously. Insert close-up of a square white-bordered print sliding out of one camera with a mechanical whirr. End on the stern cowboy in the cream hat carefully shaking the snapshot, barely suppressing a grin. Only cameras, no weapons. Dry footsteps, leather creak, two shutters, whirring film. No dialogue or titles.","720p","16:9",8,true,"mp4",26122603,"fixed",false],"widgets_values_named":{"model":"Seedance 2.6 Flash","model.prompt":"Eight-second photoreal cinematic western comedy, two adult cowboys facing each other ten paces apart on an empty dusty frontier street at golden hour. One wears a cream hat and brown coat, the other a black hat and dark vest. Wide symmetrical standoff, tumbleweed rolling between them. Rapid close-ups of narrowed eyes, fingers twitching beside leather hip pouches. Wind falls silent. On a single beat BOTH men whip chunky vintage instant film CAMERAS from their pouches, raise the cameras to their eyes and photograph one another. Wide side view captures both flashes simultaneously. Insert close-up of a square white-bordered print sliding out of one camera with a mechanical whirr. End on the stern cowboy in the cream hat carefully shaking the snapshot, barely suppressing a grin. Only cameras, no weapons. Dry footsteps, leather creak, two shutters, whirring film. No dialogue or titles.","model.resolution":"720p","model.ratio":"16:9","model.duration":8,"model.generate_audio":true,"model.output_format":"mp4","seed":26122603,"control_after_generate":"fixed","watermark":false}},{"id":4,"type":"SaveVideo","pos":[640,0],"size":[600,470],"flags":{},"order":1,"mode":0,"inputs":[{"name":"video","type":"VIDEO","link":2}],"outputs":[{"name":"video","type":"VIDEO","links":null}],"properties":{},"widgets_values":["video/api_seedance2_6_flash_t2v","auto","auto"],"widgets_values_named":{"filename_prefix":"video/api_seedance2_6_flash_t2v","format":"auto","codec":"auto"}}],"links":[[2,3,0,4,0,"VIDEO"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.65,"offset":[130,145]}},"version":0.4,"last_group_id":4},"video_minimax_h3_character_swap":{"id":"8ad74292-2de5-4ba4-859c-6f38a2505c95","revision":0,"last_node_id":164,"last_link_id":318,"nodes":[{"id":92,"type":"SaveVideo","pos":[3820,5230],"size":[1340,860],"flags":{},"order":42,"mode":0,"properties":{"cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"video","type":"VIDEO","link":260}],"outputs":[{"name":"video","type":"VIDEO","links":null}],"widgets_values":["video/H3_Character_Swap","auto","auto","auto"],"widgets_values_named":{"filename_prefix":"video/H3_Character_Swap","format":"auto","format.codec":"auto","codec":"auto"}},{"id":115,"type":"ResolutionSelector","pos":[-1450,5990],"size":[370,190],"flags":{},"order":0,"mode":0,"showAdvanced":false,"properties":{"Node name for S&R":"ResolutionSelector","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"width","type":"INT","links":[276,309]},{"name":"height","type":"INT","links":[277,312]}],"title":"Resolution Selector (Size)","widgets_values":["16:9 (Widescreen)",0.4,32],"widgets_values_named":{"aspect_ratio":"16:9 (Widescreen)","megapixels":0.4,"multiple":32},"color":"#322","bgcolor":"#533"},{"id":116,"type":"MarkdownNote","pos":[-2140,4850],"size":[590,1090],"flags":{},"order":1,"mode":0,"properties":{},"inputs":[],"outputs":[],"title":"MiniMax H3 Character Swap","widgets_values":["## MiniMax H3 \u00b7 [Character Swap](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA)\n\nMatch **Size** and **Duration** to the 24 fps source.\n\n| Input | What to use |\n| --- | --- |\n| `<Video 1>` | One continuous shot for motion and timing |\n| `<Picture 1>` | A clear portrait of the replacement character |\n| Prompt | Identify the person to replace. |\n\nChoose one clothing source, either `<Video 1>` or `<Picture 1>`.\n\n### Quick start\n\nH3 supports **4\u201315 seconds at 24 fps** and generates new stereo audio.\n\nLeave **Character Swap** at 1.0. Set Turbo, context windows and upscale in **feature flags**.\n\n| Goal | Settings |\n| --- | --- |\n| First preview | 5 s \u00b7 Windows off \u00b7 Upscale off |\n| Faster preview | **Turbo mode** on \u00b7 4 steps instead of 20 |\n| Limited VRAM | Windows on \u00b7 Upscale off |\n| Final detail | Keep duration \u00b7 Upscale on at 1.5\u00d7 |\n\n### Context windows\n\nUse **enable context windows** to save VRAM. Set clip length with **duration**.\n\n| Parameter | Start | How to tune |\n| --- | --- | --- |\n| `context_length` | 124 | Try 107 to save VRAM |\n| `context_overlap` | 39 | Try 56 to smooth seams |\n| `fuse_method` | pyramid | Blends overlapping frames |\n| `sequential_steps` | 0 | Try 1 for continuous motion |\n| `carry_frames` | 5 | Used with sequential steps |\n\nAdjust length and overlap in steps of 17. Keep overlap below length.\n\n### Latent upscale\n\n1. Once motion looks right, turn on **enable latent upscale**.\n2. Select the H3 model in **Load Latent Upscale Model**.\n3. Set **upscale factor** to **1.5\u00d7** (640 \u00d7 640 \u2192 960 \u00d7 960).\n\nH3 enlarges the video latent and refines it in a second pass. Audio stays unchanged. Higher scales (1\u20132\u00d7) need more VRAM.\n\n## Input Assets\n\n- [Source video](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/h3_dune_turn.mp4)\n- [Character reference](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/h3_copper_pilot.png)"],"widgets_values_named":{"text":"## MiniMax H3 \u00b7 [Character Swap](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA)\n\nMatch **Size** and **Duration** to the 24 fps source.\n\n| Input | What to use |\n| --- | --- |\n| `<Video 1>` | One continuous shot for motion and timing |\n| `<Picture 1>` | A clear portrait of the replacement character |\n| Prompt | Identify the person to replace. |\n\nChoose one clothing source, either `<Video 1>` or `<Picture 1>`.\n\n### Quick start\n\nH3 supports **4\u201315 seconds at 24 fps** and generates new stereo audio.\n\nLeave **Character Swap** at 1.0. Set Turbo, context windows and upscale in **feature flags**.\n\n| Goal | Settings |\n| --- | --- |\n| First preview | 5 s \u00b7 Windows off \u00b7 Upscale off |\n| Faster preview | **Turbo mode** on \u00b7 4 steps instead of 20 |\n| Limited VRAM | Windows on \u00b7 Upscale off |\n| Final detail | Keep duration \u00b7 Upscale on at 1.5\u00d7 |\n\n### Context windows\n\nUse **enable context windows** to save VRAM. Set clip length with **duration**.\n\n| Parameter | Start | How to tune |\n| --- | --- | --- |\n| `context_length` | 124 | Try 107 to save VRAM |\n| `context_overlap` | 39 | Try 56 to smooth seams |\n| `fuse_method` | pyramid | Blends overlapping frames |\n| `sequential_steps` | 0 | Try 1 for continuous motion |\n| `carry_frames` | 5 | Used with sequential steps |\n\nAdjust length and overlap in steps of 17. Keep overlap below length.\n\n### Latent upscale\n\n1. Once motion looks right, turn on **enable latent upscale**.\n2. Select the H3 model in **Load Latent Upscale Model**.\n3. Set **upscale factor** to **1.5\u00d7** (640 \u00d7 640 \u2192 960 \u00d7 960).\n\nH3 enlarges the video latent and refines it in a second pass. Audio stays unchanged. Higher scales (1\u20132\u00d7) need more VRAM.\n\n## Input Assets\n\n- [Source video](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/h3_dune_turn.mp4)\n- [Character reference](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/h3_copper_pilot.png)"},"color":"#222","bgcolor":"#000"},{"id":117,"type":"MarkdownNote","pos":[-2830,4850],"size":[650,1390],"flags":{},"order":2,"mode":0,"properties":{},"inputs":[],"outputs":[],"title":"Note: Model Links","widgets_values":["## Model Links\n\n- [Hugging Face:Comfy-Org/MiniMax-H3](https://huggingface.co/Comfy-Org/MiniMax-H3)\n\n### Alternative Repos\n\n- [ModelScope:Comfy-Org/MiniMax-H3](https://modelscope.cn/models/Comfy-Org/MiniMax-H3)\n\n**vae**\n\n- [minimax_h3_video_vae_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_video_vae_int8_convrot.safetensors) (2.62 GB)\n- [minimax_h3_audio_vae_fp32.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_audio_vae_fp32.safetensors) (577.2 MB)\n\n**diffusion_models**\n\n- [minimax_h3_ref2va_pruned_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_ref2va_pruned_int8_convrot.safetensors) (19.53 GB)\n\n**text_encoders**\n\n- [qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors) (14.61 GB)\n\n**loras**\n\n- [h3_character_swap_v1.5.safetensors](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA/resolve/main/h3_character_swap_v1.5.safetensors) (155 MB)\n\n- 4 steps: [minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/loras/minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors) (1.82 GB)\n\n**latent_upscale_models** (required even when upscaling is off)\n\n- [minimax_h3_latent_upscaler_3d_v1_bf16.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/latent_upscale_models/minimax_h3_latent_upscaler_3d_v1_bf16.safetensors) (691 MB)\n\n**embeddings**\n\n- [10 style embeddings](https://huggingface.co/Comfy-Org/MiniMax-H3/tree/main/embeddings) (`minimaxh3_*.safetensors`), for example `minimaxh3_art_is_explosion`\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 vae/\n\u2502   \u2502   \u251c\u2500\u2500 minimax_h3_video_vae_int8_convrot.safetensors\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_audio_vae_fp32.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 diffusion_models/\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_ref2va_pruned_int8_convrot.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502   \u2502   \u2514\u2500\u2500 qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 loras/\n\u2502   \u2502   \u251c\u2500\u2500 h3_character_swap_v1.5.safetensors\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 latent_upscale_models/\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_latent_upscaler_3d_v1_bf16.safetensors\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 embeddings/\n\u2502       \u2514\u2500\u2500 minimaxh3_art_is_explosion.safetensors\n```\n\n## Using Prompt Embeddings\n\nPrompt embeddings (supported since [ComfyUI#15697](https://github.com/Comfy-Org/ComfyUI/pull/15697)) add reusable style tokens to your prompt. Download one or more embeddings from the folder above into `ComfyUI/models/embeddings/`, then reference one in the prompt text with the `embedding:` prefix and the filename without its extension, for example:\n\n`embedding:minimaxh3_art_is_explosion`\n\nUsing an embedding is optional and the template runs fine without one.\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/comfyanonymous/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)"],"widgets_values_named":{"text":"## Model Links\n\n- [Hugging Face:Comfy-Org/MiniMax-H3](https://huggingface.co/Comfy-Org/MiniMax-H3)\n\n### Alternative Repos\n\n- [ModelScope:Comfy-Org/MiniMax-H3](https://modelscope.cn/models/Comfy-Org/MiniMax-H3)\n\n**vae**\n\n- [minimax_h3_video_vae_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_video_vae_int8_convrot.safetensors) (2.62 GB)\n- [minimax_h3_audio_vae_fp32.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_audio_vae_fp32.safetensors) (577.2 MB)\n\n**diffusion_models**\n\n- [minimax_h3_ref2va_pruned_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_ref2va_pruned_int8_convrot.safetensors) (19.53 GB)\n\n**text_encoders**\n\n- [qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors) (14.61 GB)\n\n**loras**\n\n- [h3_character_swap_v1.5.safetensors](https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA/resolve/main/h3_character_swap_v1.5.safetensors) (155 MB)\n\n- 4 steps: [minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/loras/minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors) (1.82 GB)\n\n**latent_upscale_models** (required even when upscaling is off)\n\n- [minimax_h3_latent_upscaler_3d_v1_bf16.safetensors](https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/latent_upscale_models/minimax_h3_latent_upscaler_3d_v1_bf16.safetensors) (691 MB)\n\n**embeddings**\n\n- [10 style embeddings](https://huggingface.co/Comfy-Org/MiniMax-H3/tree/main/embeddings) (`minimaxh3_*.safetensors`), for example `minimaxh3_art_is_explosion`\n\n## Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 vae/\n\u2502   \u2502   \u251c\u2500\u2500 minimax_h3_video_vae_int8_convrot.safetensors\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_audio_vae_fp32.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 diffusion_models/\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_ref2va_pruned_int8_convrot.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 text_encoders/\n\u2502   \u2502   \u2514\u2500\u2500 qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 loras/\n\u2502   \u2502   \u251c\u2500\u2500 h3_character_swap_v1.5.safetensors\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 latent_upscale_models/\n\u2502   \u2502   \u2514\u2500\u2500 minimax_h3_latent_upscaler_3d_v1_bf16.safetensors\n\u2502   \u2514\u2500\u2500 \ud83d\udcc2 embeddings/\n\u2502       \u2514\u2500\u2500 minimaxh3_art_is_explosion.safetensors\n```\n\n## Using Prompt Embeddings\n\nPrompt embeddings (supported since [ComfyUI#15697](https://github.com/Comfy-Org/ComfyUI/pull/15697)) add reusable style tokens to your prompt. Download one or more embeddings from the folder above into `ComfyUI/models/embeddings/`, then reference one in the prompt text with the `embedding:` prefix and the filename without its extension, for example:\n\n`embedding:minimaxh3_art_is_explosion`\n\nUsing an embedding is optional and the template runs fine without one.\n\n## Report Issue\n\nNote: if this workflow does not run, first make sure ComfyUI is up to date and its models are prepared ([update guide](https://docs.comfy.org/installation/update_comfyui)).\n\n1. **Desktop**: on the build's Overview tab click **Update**; if a node or feature is still missing, switch the update channel there to **Latest on GitHub** and update again (Stable is the default).\n2. **Portable**: run `update/update_comfyui.bat`.\n3. **Manual install**: `git checkout master && git pull` in the ComfyUI folder.\n4. **Comfy Cloud**: follows stable releases only, so this template may not be available there yet.\n\n- Cannot run / runtime errors: [ComfyUI/issues](https://github.com/comfyanonymous/ComfyUI/issues)\n- UI / frontend issues: [ComfyUI_frontend/issues](https://github.com/Comfy-Org/ComfyUI_frontend/issues)\n- Workflow issues: [workflow_templates/issues](https://github.com/Comfy-Org/workflow_templates/issues)"},"color":"#222","bgcolor":"#000"},{"id":119,"type":"VAELoader","pos":[-1490,5555],"size":[640,75],"flags":{},"order":3,"mode":0,"properties":{"Node name for S&R":"VAELoader","cnr_id":"comfy-core","ver":"0.33.0","models":[{"name":"minimax_h3_video_vae_int8_convrot.safetensors","url":"https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_video_vae_int8_convrot.safetensors","directory":"vae"}]},"inputs":[],"outputs":[{"name":"VAE","type":"VAE","links":[251,273]}],"widgets_values":["minimax_h3_video_vae_int8_convrot.safetensors"],"widgets_values_named":{"vae_name":"minimax_h3_video_vae_int8_convrot.safetensors"}},{"id":120,"type":"VAELoader","pos":[-1490,5685],"size":[640,75],"flags":{},"order":4,"mode":0,"properties":{"Node name for S&R":"VAELoader","cnr_id":"comfy-core","ver":"0.33.0","models":[{"name":"minimax_h3_audio_vae_fp32.safetensors","url":"https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/vae/minimax_h3_audio_vae_fp32.safetensors","directory":"vae"}]},"inputs":[],"outputs":[{"name":"VAE","type":"VAE","links":[250,274]}],"widgets_values":["minimax_h3_audio_vae_fp32.safetensors"],"widgets_values_named":{"vae_name":"minimax_h3_audio_vae_fp32.safetensors"}},{"id":121,"type":"VAEDecodeAudio","pos":[3000,5710],"size":[230,80],"flags":{"collapsed":false},"order":36,"mode":0,"properties":{"Node name for S&R":"VAEDecodeAudio","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"samples","type":"LATENT","link":281},{"name":"vae","type":"VAE","link":250}],"outputs":[{"name":"AUDIO","type":"AUDIO","links":[259]}]},{"id":122,"type":"VAEDecode","pos":[3000,5570],"size":[230,80],"flags":{"collapsed":false},"order":40,"mode":0,"properties":{"Node name for S&R":"VAEDecode","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"samples","type":"LATENT","link":280},{"name":"vae","type":"VAE","link":251}],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[258]}]},{"id":123,"type":"KSamplerSelect","pos":[1500,5340],"size":[370,90],"flags":{},"order":5,"mode":0,"properties":{"Node name for S&R":"KSamplerSelect","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"SAMPLER","type":"SAMPLER","links":[255,304]}],"widgets_values":["res_multistep"],"widgets_values_named":{"sampler_name":"res_multistep"}},{"id":124,"type":"BasicScheduler","pos":[1500,5490],"size":[370,150],"flags":{},"order":32,"mode":0,"properties":{"Node name for S&R":"BasicScheduler","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"model","type":"MODEL","link":252},{"name":"steps","type":"INT","widget":{"name":"steps"},"link":289}],"outputs":[{"name":"SIGMAS","type":"SIGMAS","links":[256,301]}],"widgets_values":["simple",20,1],"widgets_values_named":{"scheduler":"simple","steps":20,"denoise":1}},{"id":125,"type":"SamplerCustomAdvanced","pos":[1920,5170],"size":[490,310],"flags":{},"order":35,"mode":0,"properties":{"Node name for S&R":"SamplerCustomAdvanced","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"noise","type":"NOISE","link":253},{"name":"guider","type":"GUIDER","link":254},{"name":"sampler","type":"SAMPLER","link":255},{"name":"sigmas","type":"SIGMAS","link":256},{"name":"latent_image","type":"LATENT","link":271}],"outputs":[{"name":"output","type":"LATENT","links":[281,299,306]},{"name":"denoised_output","type":"LATENT","links":[]}]},{"id":126,"type":"BasicGuider","pos":[1500,5210],"size":[360,80],"flags":{},"order":33,"mode":0,"properties":{"Node name for S&R":"BasicGuider","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"model","type":"MODEL","link":288},{"name":"conditioning","type":"CONDITIONING","link":270}],"outputs":[{"name":"GUIDER","type":"GUIDER","links":[254,303]}]},{"id":127,"type":"UNETLoader","pos":[-1490,4930],"size":[640,90],"flags":{},"order":6,"mode":0,"properties":{"Node name for S&R":"UNETLoader","cnr_id":"comfy-core","ver":"0.33.0","models":[{"name":"minimax_h3_ref2va_pruned_int8_convrot.safetensors","url":"https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/diffusion_models/minimax_h3_ref2va_pruned_int8_convrot.safetensors","directory":"diffusion_models"}]},"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","links":[317]}],"widgets_values":["minimax_h3_ref2va_pruned_int8_convrot.safetensors","default"],"widgets_values_named":{"unet_name":"minimax_h3_ref2va_pruned_int8_convrot.safetensors","weight_dtype":"default"}},{"id":128,"type":"CLIPLoader","pos":[-1490,5375],"size":[640,125],"flags":{},"order":7,"mode":0,"properties":{"Node name for S&R":"CLIPLoader","cnr_id":"comfy-core","ver":"0.33.0","models":[{"name":"qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors","url":"https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors","directory":"text_encoders"}]},"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[272]}],"widgets_values":["qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors","minimax","default"],"widgets_values_named":{"clip_name":"qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors","type":"minimax","device":"default"}},{"id":129,"type":"RandomNoise","pos":[1500,5050],"size":[360,90],"flags":{},"order":8,"mode":0,"properties":{"Node name for S&R":"RandomNoise","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"NOISE","type":"NOISE","links":[253,302]}],"widgets_values":[261662374822964,"randomize"],"widgets_values_named":{"noise_seed":261662374822964,"control_after_generate":"randomize"}},{"id":130,"type":"CreateVideo","pos":[3330,5580],"size":[270,180],"flags":{},"order":41,"mode":0,"properties":{"Node name for S&R":"CreateVideo","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"images","type":"IMAGE","link":258},{"name":"audio","shape":7,"type":"AUDIO","link":259}],"outputs":[{"name":"VIDEO","type":"VIDEO","links":[260]}],"widgets_values":[24,8,"sRGB","auto","none"],"widgets_values_named":{"fps":24,"bit_depth":8,"color_space":"sRGB","chroma_subsampling":"auto","codec":"none"}},{"id":131,"type":"ComfyMathExpression","pos":[-770,5590],"size":[430,190],"flags":{},"order":23,"mode":0,"properties":{"Node name for S&R":"ComfyMathExpression","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"values","type":"COMFY_AUTOGROW_V3","link":null},{"label":"a","name":"values.a","shape":7,"type":"FLOAT,INT,BOOLEAN","link":261},{"label":"b","name":"values.b","shape":7,"type":"FLOAT,INT,BOOLEAN","link":null}],"outputs":[{"name":"FLOAT","type":"FLOAT","links":[]},{"name":"INT","type":"INT","links":[275]},{"name":"BOOL","type":"BOOLEAN","links":[]}],"widgets_values":["max(5, round(a * 24)) + (5 - (max(5, round(a * 24)) % 17)) % 17"],"widgets_values_named":{"expression":"max(5, round(a * 24)) + (5 - (max(5, round(a * 24)) % 17)) % 17"}},{"id":132,"type":"PrimitiveFloat","pos":[-1450,6260],"size":[370,90],"flags":{},"order":9,"mode":0,"properties":{"Node name for S&R":"PrimitiveFloat","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"FLOAT","type":"FLOAT","links":[261]}],"title":"Float (Duration)","widgets_values":[5],"widgets_values_named":{"value":5},"color":"#322","bgcolor":"#533"},{"id":136,"type":"MiniMaxH3ReferenceToVideo","pos":[-770,4950],"size":[430,550],"flags":{},"order":28,"mode":0,"properties":{"Node name for S&R":"MiniMaxH3ReferenceToVideo","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"clip","type":"CLIP","link":272},{"name":"prompt","type":"STRING","widget":{"name":"prompt"},"link":279},{"name":"width","type":"INT","widget":{"name":"width"},"link":276},{"name":"height","type":"INT","widget":{"name":"height"},"link":277},{"name":"length","type":"INT","widget":{"name":"length"},"link":275},{"name":"vae","shape":7,"type":"VAE","link":273},{"name":"audio_vae","shape":7,"type":"VAE","link":274},{"name":"ref_images","type":"COMFY_AUTOGROW_V3","link":null},{"label":"ref_image_0","name":"ref_images.ref_image_0","shape":7,"type":"IMAGE","link":278},{"label":"ref_image_1","name":"ref_images.ref_image_1","shape":7,"type":"IMAGE","link":null},{"name":"ref_videos","type":"COMFY_AUTOGROW_V3","link":null},{"label":"ref_video_0","name":"ref_videos.ref_video_0","shape":7,"type":"IMAGE","link":282},{"label":"ref_video_1","name":"ref_videos.ref_video_1","shape":7,"type":"IMAGE","link":null},{"name":"ref_video_audios","type":"COMFY_AUTOGROW_V3","link":null},{"label":"ref_video_audio_0","name":"ref_video_audios.ref_video_audio_0","shape":7,"type":"AUDIO","link":null},{"name":"ref_audios","type":"COMFY_AUTOGROW_V3","link":null},{"label":"ref_audio_0","name":"ref_audios.ref_audio_0","shape":7,"type":"AUDIO","link":null}],"outputs":[{"name":"positive","type":"CONDITIONING","links":[270]},{"name":"LATENT","type":"LATENT","links":[271]}],"widgets_values":["",1344,768,124,"match"],"widgets_values_named":{"prompt":"","width":1344,"height":768,"length":124,"ref_image_size":"match"}},{"id":137,"type":"LoadImage","pos":[-990,5990],"size":[650,400],"flags":{},"order":10,"mode":0,"properties":{"Node name for S&R":"LoadImage","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[278]},{"name":"MASK","type":"MASK","links":null}],"widgets_values":["h3_copper_pilot.png","image"],"widgets_values_named":{"image":"h3_copper_pilot.png","upload":"image"},"title":"Load Image (Picture 1)"},{"id":138,"type":"PrimitiveStringMultiline","pos":[-1450,6470],"size":[370,500],"flags":{},"order":11,"mode":0,"properties":{"Node name for S&R":"PrimitiveStringMultiline","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"STRING","type":"STRING","links":[279]}],"title":"Input Text (Prompt)","widgets_values":["Replace the model in <Video 1> with the woman in <Picture 1>. Match her face, short copper curls, gold hoop earrings and teal jumpsuit with its ivory collar. Keep the long flowing outer coat from the video, now in deep teal silk. Follow each uphill stride, the pivot and the gaze into camera. Preserve the wind-blown fabric, sand, sunlit dune ridge, camera motion and timing."],"widgets_values_named":{"value":"Replace the model in <Video 1> with the woman in <Picture 1>. Match her face, short copper curls, gold hoop earrings and teal jumpsuit with its ivory collar. Keep the long flowing outer coat from the video, now in deep teal silk. Follow each uphill stride, the pivot and the gaze into camera. Preserve the wind-blown fabric, sand, sunlit dune ridge, camera motion and timing."},"color":"#322","bgcolor":"#533"},{"id":139,"type":"LoadVideo","pos":[-990,6460],"size":[650,450],"flags":{},"order":12,"mode":0,"properties":{"cnr_id":"comfy-core","ver":"0.33.0","Node name for S&R":"LoadVideo"},"inputs":[],"outputs":[{"name":"VIDEO","type":"VIDEO","links":[318]}],"widgets_values":["h3_dune_turn.mp4","image"],"widgets_values_named":{"file":"h3_dune_turn.mp4","upload":"image"},"title":"Load Video (Video 1)"},{"id":141,"type":"ComfySwitchNode","pos":[140,5120],"size":[270,110],"flags":{},"order":27,"mode":0,"properties":{"Node name for S&R":"ComfySwitchNode","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"switch","type":"BOOLEAN","widget":{"name":"switch"},"link":290},{"name":"on_false","shape":7,"type":"MODEL","link":287},{"name":"on_true","shape":7,"type":"MODEL","link":286}],"outputs":[{"name":"output","type":"MODEL","links":[292,293]}],"title":"If/Else Switch (model)","widgets_values":[false],"widgets_values_named":{"switch":false}},{"id":142,"type":"ComfySwitchNode","pos":[140,5330],"size":[270,110],"flags":{},"order":24,"mode":0,"properties":{"Node name for S&R":"ComfySwitchNode","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"switch","type":"BOOLEAN","widget":{"name":"switch"},"link":291},{"name":"on_false","shape":7,"type":"INT","link":284},{"name":"on_true","shape":7,"type":"INT","link":283}],"outputs":[{"name":"output","type":"INT","links":[289,300]}],"title":"If/Else Switch (Steps)","widgets_values":[false],"widgets_values_named":{"switch":false}},{"id":143,"type":"PrimitiveInt","pos":[-220,5220],"size":[270,90],"flags":{},"order":13,"mode":0,"properties":{"Node name for S&R":"PrimitiveInt","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"INT","type":"INT","links":[284]}],"title":"Int (Full)","widgets_values":[20,"fixed"],"widgets_values_named":{"value":20,"control_after_generate":"fixed"}},{"id":144,"type":"PrimitiveInt","pos":[-220,5360],"size":[270,90],"flags":{},"order":14,"mode":0,"properties":{"Node name for S&R":"PrimitiveInt","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"INT","type":"INT","links":[283]}],"title":"Int (Lightning LoRA)","widgets_values":[4,"fixed"],"widgets_values_named":{"value":4,"control_after_generate":"fixed"}},{"id":145,"type":"LoraLoaderModelOnly","pos":[-1490,5225],"size":[640,95],"flags":{},"order":22,"mode":0,"properties":{"Node name for S&R":"LoraLoaderModelOnly","cnr_id":"comfy-core","ver":"0.33.0","models":[{"name":"minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors","url":"https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/loras/minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors","directory":"loras"}]},"inputs":[{"name":"model","type":"MODEL","link":285}],"outputs":[{"name":"MODEL","type":"MODEL","links":[286]}],"widgets_values":["minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors",1],"widgets_values_named":{"lora_name":"minimax_h3_ref2v_turbo_4step_v0.1_comfyui_bf16.safetensors","strength_model":1},"title":"Load LoRA (Turbo)"},{"id":146,"type":"PrimitiveBoolean","pos":[90,5980],"size":[340,90],"flags":{},"order":15,"mode":0,"properties":{"Node name for S&R":"PrimitiveBoolean","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"BOOLEAN","type":"BOOLEAN","links":[290,291]}],"title":"Boolean (Turbo mode)","widgets_values":[false],"widgets_values_named":{"value":false},"color":"#322","bgcolor":"#533"},{"id":150,"type":"PrimitiveBoolean","pos":[90,6140],"size":[340,90],"flags":{},"order":16,"mode":0,"properties":{"Node name for S&R":"PrimitiveBoolean","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"BOOLEAN","type":"BOOLEAN","links":[295]}],"title":"Boolean (enable context windows)","widgets_values":[false],"widgets_values_named":{"value":false},"color":"#322","bgcolor":"#533"},{"id":162,"type":"PrimitiveBoolean","pos":[90,6300],"size":[340,90],"flags":{},"order":17,"mode":0,"properties":{"Node name for S&R":"PrimitiveBoolean","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"BOOLEAN","type":"BOOLEAN","links":[308]}],"title":"Boolean (enable latent upscale)","widgets_values":[false],"widgets_values_named":{"value":false},"color":"#322","bgcolor":"#533"},{"id":153,"type":"PrimitiveFloat","pos":[90,6450],"size":[340,90],"flags":{},"order":18,"mode":0,"properties":{"Node name for S&R":"PrimitiveFloat","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[],"outputs":[{"name":"FLOAT","type":"FLOAT","links":[310,313]}],"title":"Float (upscale factor)","widgets_values":[1.5],"widgets_values_named":{"value":1.5}},{"id":151,"type":"MiniMaxH3ContextWindows","pos":[570,5130],"size":[400,340],"flags":{},"order":30,"mode":0,"showAdvanced":true,"properties":{"Node name for S&R":"MiniMaxH3ContextWindows","cnr_id":"comfy-core"},"inputs":[{"name":"model","type":"MODEL","link":292}],"outputs":[{"name":"MODEL","type":"MODEL","slot_index":0,"links":[294]}],"widgets_values":[124,39,"pyramid",true,false,0,5],"widgets_values_named":{"context_length":124,"context_overlap":39,"fuse_method":"pyramid","freenoise":true,"split_conds_to_windows":false,"sequential_steps":0,"carry_frames":5},"color":"#223","bgcolor":"#335"},{"id":152,"type":"ComfySwitchNode","pos":[1040,5240],"size":[280,120],"flags":{},"order":31,"mode":0,"properties":{"Node name for S&R":"ComfySwitchNode","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"switch","type":"BOOLEAN","widget":{"name":"switch"},"link":295},{"name":"on_false","shape":7,"type":"MODEL","link":293},{"name":"on_true","shape":7,"type":"MODEL","link":294}],"outputs":[{"name":"output","type":"MODEL","links":[252,288]}],"widgets_values":[false],"widgets_values_named":{"switch":false}},{"id":154,"type":"ComfyMathExpression","pos":[540,6200],"size":[420,190],"flags":{"collapsed":false},"order":25,"mode":0,"properties":{"Node name for S&R":"ComfyMathExpression","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"values","type":"COMFY_AUTOGROW_V3","link":null},{"label":"a","name":"values.a","shape":7,"type":"FLOAT,INT,BOOLEAN","link":309},{"label":"b","name":"values.b","shape":7,"type":"FLOAT,INT,BOOLEAN","link":310},{"label":"c","name":"values.c","shape":7,"type":"FLOAT,INT,BOOLEAN","link":null}],"outputs":[{"name":"FLOAT","type":"FLOAT","links":null},{"name":"INT","type":"INT","links":[311]},{"name":"BOOL","type":"BOOLEAN","links":null}],"widgets_values":["max(32, round(a * min(2, max(1, b)) / 32) * 32)"],"widgets_values_named":{"expression":"max(32, round(a * min(2, max(1, b)) / 32) * 32)"}},{"id":155,"type":"ComfyMathExpression","pos":[1010,6200],"size":[420,190],"flags":{"collapsed":false},"order":26,"mode":0,"properties":{"Node name for S&R":"ComfyMathExpression","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"values","type":"COMFY_AUTOGROW_V3","link":null},{"label":"a","name":"values.a","shape":7,"type":"FLOAT,INT,BOOLEAN","link":312},{"label":"b","name":"values.b","shape":7,"type":"FLOAT,INT,BOOLEAN","link":313},{"label":"c","name":"values.c","shape":7,"type":"FLOAT,INT,BOOLEAN","link":null}],"outputs":[{"name":"FLOAT","type":"FLOAT","links":null},{"name":"INT","type":"INT","links":[314]},{"name":"BOOL","type":"BOOLEAN","links":null}],"widgets_values":["max(32, round(a * min(2, max(1, b)) / 32) * 32)"],"widgets_values_named":{"expression":"max(32, round(a * min(2, max(1, b)) / 32) * 32)"}},{"id":157,"type":"LatentUpscaleModelLoader","pos":[540,6670],"size":[500,100],"flags":{},"order":19,"mode":0,"properties":{"Node name for S&R":"LatentUpscaleModelLoader","cnr_id":"comfy-core","ver":"0.44.0","models":[{"name":"minimax_h3_latent_upscaler_3d_v1_bf16.safetensors","url":"https://huggingface.co/Comfy-Org/MiniMax-H3/resolve/main/latent_upscale_models/minimax_h3_latent_upscaler_3d_v1_bf16.safetensors","directory":"latent_upscale_models","hash":"4f57821f5837f32f7142b67d815606dbd7550f194e5c769f7d6c3f83b146a5e6","hash_type":"SHA256"}]},"inputs":[],"outputs":[{"name":"LATENT_UPSCALE_MODEL","type":"LATENT_UPSCALE_MODEL","links":[298]}],"widgets_values":["minimax_h3_latent_upscaler_3d_v1_bf16.safetensors"],"widgets_values_named":{"model_name":"minimax_h3_latent_upscaler_3d_v1_bf16.safetensors"},"color":"#223","bgcolor":"#335"},{"id":158,"type":"MiniMaxH3LatentUpscaleWithModel","pos":[1130,6680],"size":[340,170],"flags":{},"order":37,"mode":0,"properties":{"Node name for S&R":"MiniMaxH3LatentUpscaleWithModel","cnr_id":"comfy-core","ver":"0.44.0"},"inputs":[{"name":"model","type":"LATENT_UPSCALE_MODEL","link":298},{"name":"samples","type":"LATENT","link":299},{"name":"width","type":"INT","widget":{"name":"width"},"link":311},{"name":"height","type":"INT","widget":{"name":"height"},"link":314}],"outputs":[{"name":"LATENT","type":"LATENT","links":[305]}],"widgets_values":[1536,1536],"widgets_values_named":{"width":1536,"height":1536}},{"id":159,"type":"ComfyMathExpression","pos":[1590,6040],"size":[370,150],"flags":{"collapsed":false},"order":29,"mode":0,"properties":{"Node name for S&R":"ComfyMathExpression","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"values","type":"COMFY_AUTOGROW_V3","link":null},{"label":"a","name":"values.a","shape":7,"type":"FLOAT,INT,BOOLEAN","link":300},{"label":"b","name":"values.b","shape":7,"type":"FLOAT,INT,BOOLEAN","link":null}],"outputs":[{"name":"FLOAT","type":"FLOAT","links":null},{"name":"INT","type":"INT","links":[315]},{"name":"BOOL","type":"BOOLEAN","links":null}],"widgets_values":["max(0, a // 2)"],"widgets_values_named":{"expression":"max(0, a // 2)"}},{"id":160,"type":"SplitSigmas","pos":[1600,6250],"size":[340,120],"flags":{},"order":34,"mode":0,"properties":{"Node name for S&R":"SplitSigmas","cnr_id":"comfy-core","ver":"0.44.0"},"inputs":[{"name":"sigmas","type":"SIGMAS","link":301},{"name":"step","type":"INT","widget":{"name":"step"},"link":315}],"outputs":[{"name":"high_sigmas","type":"SIGMAS","links":null},{"name":"low_sigmas","type":"SIGMAS","links":[316]}],"widgets_values":[4],"widgets_values_named":{"step":4}},{"id":163,"type":"SamplerCustomAdvanced","pos":[2040,6000],"size":[410,550],"flags":{},"order":38,"mode":0,"properties":{"Node name for S&R":"SamplerCustomAdvanced","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"noise","type":"NOISE","link":302},{"name":"guider","type":"GUIDER","link":303},{"name":"sampler","type":"SAMPLER","link":304},{"name":"sigmas","type":"SIGMAS","link":316},{"name":"latent_image","type":"LATENT","link":305}],"outputs":[{"name":"output","type":"LATENT","links":[307]},{"name":"denoised_output","type":"LATENT","links":null}]},{"id":164,"type":"ComfySwitchNode","pos":[2610,5610],"size":[290,90],"flags":{},"order":39,"mode":0,"properties":{"Node name for S&R":"ComfySwitchNode","cnr_id":"comfy-core","ver":"0.33.0"},"inputs":[{"name":"switch","type":"BOOLEAN","widget":{"name":"switch"},"link":308},{"name":"on_false","shape":7,"type":"LATENT","link":306},{"name":"on_true","shape":7,"type":"LATENT","link":307}],"outputs":[{"name":"output","type":"LATENT","links":[280]}],"widgets_values":[false],"widgets_values_named":{"switch":false}},{"id":147,"type":"LoraLoaderModelOnly","pos":[-1490,5075],"size":[640,95],"flags":{},"order":20,"mode":0,"inputs":[{"name":"model","type":"MODEL","link":317}],"outputs":[{"name":"MODEL","type":"MODEL","links":[285,287]}],"properties":{"cnr_id":"comfy-core","ver":"0.33.0","Node name for S&R":"LoraLoaderModelOnly","models":[{"name":"h3_character_swap_v1.5.safetensors","url":"https://huggingface.co/akatz-ai/MiniMax-H3-Character-Swap-LoRA/resolve/main/h3_character_swap_v1.5.safetensors","directory":"loras","hash":"8f2c3c3eba161df8d0c6099598b4730f641f5ce01e04cd16d2427cff8a35218f","hash_type":"SHA256"}]},"widgets_values":["h3_character_swap_v1.5.safetensors",1],"widgets_values_named":{"lora_name":"h3_character_swap_v1.5.safetensors","strength_model":1},"title":"Load LoRA (Character Swap)"},{"id":148,"type":"GetVideoComponents","pos":[-280,6680],"size":[300,150],"flags":{},"order":21,"mode":0,"inputs":[{"name":"video","type":"VIDEO","link":318}],"outputs":[{"name":"images","type":"IMAGE","links":[282]},{"name":"audio","type":"AUDIO","links":null},{"name":"fps","type":"FLOAT","links":null}],"properties":{"cnr_id":"comfy-core","ver":"0.33.0","Node name for S&R":"GetVideoComponents"}}],"links":[[250,120,0,121,1,"VAE"],[251,119,0,122,1,"VAE"],[252,152,0,124,0,"MODEL"],[253,129,0,125,0,"NOISE"],[254,126,0,125,1,"GUIDER"],[255,123,0,125,2,"SAMPLER"],[256,124,0,125,3,"SIGMAS"],[258,122,0,130,0,"IMAGE"],[270,136,0,126,1,"CONDITIONING"],[271,136,1,125,4,"LATENT"],[280,164,0,122,0,"LATENT"],[281,125,0,121,0,"LATENT"],[285,147,0,145,0,"MODEL"],[288,152,0,126,0,"MODEL"],[292,141,0,151,0,"MODEL"],[298,157,0,158,0,"LATENT_UPSCALE_MODEL"],[299,125,0,158,1,"LATENT"],[301,124,0,160,0,"SIGMAS"],[302,129,0,163,0,"NOISE"],[303,126,0,163,1,"GUIDER"],[304,123,0,163,2,"SAMPLER"],[305,158,0,163,4,"LATENT"],[311,154,1,158,2,"INT"],[314,155,1,158,3,"INT"],[315,159,1,160,1,"INT"],[316,160,1,163,3,"SIGMAS"],[261,132,0,131,1,"FLOAT"],[272,128,0,136,0,"CLIP"],[279,138,0,136,1,"STRING"],[276,115,0,136,2,"INT"],[277,115,1,136,3,"INT"],[275,131,1,136,4,"INT"],[273,119,0,136,5,"VAE"],[274,120,0,136,6,"VAE"],[278,137,0,136,8,"IMAGE"],[282,148,0,136,11,"IMAGE"],[309,115,0,154,1,"INT"],[310,153,0,154,2,"FLOAT"],[312,115,1,155,1,"INT"],[313,153,0,155,2,"FLOAT"],[300,142,0,159,1,"INT"],[289,142,0,124,1,"INT"],[259,121,0,130,1,"AUDIO"],[287,147,0,141,1,"MODEL"],[286,145,0,141,2,"MODEL"],[290,146,0,141,0,"BOOLEAN"],[284,143,0,142,1,"INT"],[283,144,0,142,2,"INT"],[291,146,0,142,0,"BOOLEAN"],[293,141,0,152,1,"MODEL"],[294,151,0,152,2,"MODEL"],[295,150,0,152,0,"BOOLEAN"],[306,125,0,164,1,"LATENT"],[307,163,0,164,2,"LATENT"],[308,162,0,164,0,"BOOLEAN"],[260,130,0,92,0,"VIDEO"],[317,127,0,147,0,"MODEL"],[318,139,0,148,0,"VIDEO"]],"groups":[{"id":1,"title":"Models","bounding":[-1520,4840,700,980],"color":"#3f789e","flags":{}},{"id":6,"title":"Conditioning","bounding":[-790,4840,470,980],"color":"#444","flags":{}},{"id":3,"title":"Turbo mode","bounding":[-280,4840,750,980],"color":"#444","flags":{}},{"id":7,"title":"Context windows","bounding":[500,4840,890,980],"color":"#444","flags":{}},{"id":2,"title":"Sampling","bounding":[1420,4840,1080,980],"color":"#444","flags":{}},{"id":12,"title":"Latent Switch","bounding":[2560,5480,360,330],"color":"#444","flags":{}},{"id":4,"title":"Decoding and create video","bounding":[2950,5480,700,330],"color":"#444","flags":{}},{"id":5,"title":"User Inputs","bounding":[-1520,5860,1990,1130],"color":"#3f789e","flags":{}},{"id":11,"title":"Latent Upscale","bounding":[500,5860,2000,1130],"color":"#444","flags":{}},{"id":8,"title":"Upscale size","bounding":[520,5940,975,510],"color":"#444","flags":{}},{"id":10,"title":"Upscale latent","bounding":[520,6490,975,470],"flags":{}},{"id":9,"title":"Refinement","bounding":[1530,5940,950,1020],"flags":{}},{"id":13,"title":"feature flags","bounding":[70,5910,370,680],"color":"#444","flags":{}}],"config":{},"extra":{"ds":{"scale":0.26868665273195,"offset":[3636.7116096516725,-3758.3338387289477]},"frontendVersion":"1.61.21","VHS_latentpreview":false,"VHS_latentpreviewrate":0,"VHS_MetadataImage":true,"VHS_KeepIntermediate":true},"version":0.4},"audio_ace_music_flash_yue2":{"id":"fb732de1-6149-426a-8e0d-0c7fad23eeff","revision":0,"last_node_id":29,"last_link_id":25,"nodes":[{"id":14,"type":"MarkdownNote","pos":[-840,120],"size":[520,270],"flags":{},"order":5,"mode":0,"properties":{"Node name for S&R":"MarkdownNote"},"inputs":[],"outputs":[],"title":"How to use this graph","widgets_values":["# ACE Music V1 Flash + YuE2: Text to Music\n\nWrite a song with **ACE Music V1 Flash**, then render the audio with **YuE2**. ACE creates the score, plan and audio codes that YuE2 uses to perform the song.\n\n## About this workflow\n\n1. Describe the sound in **Caption** (genre, vocal, BPM, key, instruments, mood) and write the words in **Lyrics** with `[Verse]` / `[Chorus]` tags on their own lines. Empty lyrics = instrumental.\n2. Set **Maximum duration (seconds)** (a ceiling, max 600 s) and **Seed**.\n3. Run the workflow. The song saves to `output/audio/<prefix>_00001.flac`."],"widgets_values_named":{"text":"# ACE Music V1 Flash + YuE2: Text to Music\n\nWrite a song with **ACE Music V1 Flash**, then render the audio with **YuE2**. ACE creates the score, plan and audio codes that YuE2 uses to perform the song.\n\n## About this workflow\n\n1. Describe the sound in **Caption** (genre, vocal, BPM, key, instruments, mood) and write the words in **Lyrics** with `[Verse]` / `[Chorus]` tags on their own lines. Empty lyrics = instrumental.\n2. Set **Maximum duration (seconds)** (a ceiling, max 600 s) and **Seed**.\n3. Run the workflow. The song saves to `output/audio/<prefix>_00001.flac`."},"color":"#222","bgcolor":"#000"},{"id":17,"type":"MarkdownNote","pos":[-840,490],"size":[520,520],"flags":{},"order":6,"mode":0,"properties":{"Node name for S&R":"MarkdownNote"},"inputs":[],"outputs":[],"title":"Model download","widgets_values":["## Model Links\n\n- [Hugging Face:Comfy-Org/ACE-Music-V1-Flash](https://huggingface.co/Comfy-Org/ACE-Music-V1-Flash)\n- [Hugging Face:Comfy-Org/YuE2](https://huggingface.co/Comfy-Org/YuE2)\n\n### Alternative Repos\n\n- [ModelScope:Comfy-Org/ACE-Music-V1-Flash](https://modelscope.cn/models/Comfy-Org/ACE-Music-V1-Flash)\n- [ModelScope:Comfy-Org/YuE2](https://modelscope.cn/models/Comfy-Org/YuE2)\n\n**checkpoints**\n\n- [ace_music_v1_flash_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/ACE-Music-V1-Flash/resolve/main/checkpoints/ace_music_v1_flash_int8_convrot.safetensors) (6.92 GB)\n- [yue2_3b_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/YuE2/resolve/main/checkpoints/yue2_3b_int8_convrot.safetensors) (3.69 GB)\n\n### Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 checkpoints/\n\u2502   \u2502   \u251c\u2500\u2500 ace_music_v1_flash_int8_convrot.safetensors\n\u2502   \u2502   \u2514\u2500\u2500 yue2_3b_int8_convrot.safetensors\n```\n\n## Report Issue\n\n[Report a template issue](https://github.com/Comfy-Org/workflow_templates/issues/new/choose)"],"widgets_values_named":{"text":"## Model Links\n\n- [Hugging Face:Comfy-Org/ACE-Music-V1-Flash](https://huggingface.co/Comfy-Org/ACE-Music-V1-Flash)\n- [Hugging Face:Comfy-Org/YuE2](https://huggingface.co/Comfy-Org/YuE2)\n\n### Alternative Repos\n\n- [ModelScope:Comfy-Org/ACE-Music-V1-Flash](https://modelscope.cn/models/Comfy-Org/ACE-Music-V1-Flash)\n- [ModelScope:Comfy-Org/YuE2](https://modelscope.cn/models/Comfy-Org/YuE2)\n\n**checkpoints**\n\n- [ace_music_v1_flash_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/ACE-Music-V1-Flash/resolve/main/checkpoints/ace_music_v1_flash_int8_convrot.safetensors) (6.92 GB)\n- [yue2_3b_int8_convrot.safetensors](https://huggingface.co/Comfy-Org/YuE2/resolve/main/checkpoints/yue2_3b_int8_convrot.safetensors) (3.69 GB)\n\n### Model Storage Location\n\n```\n\ud83d\udcc2 ComfyUI/\n\u251c\u2500\u2500 \ud83d\udcc2 models/\n\u2502   \u251c\u2500\u2500 \ud83d\udcc2 checkpoints/\n\u2502   \u2502   \u251c\u2500\u2500 ace_music_v1_flash_int8_convrot.safetensors\n\u2502   \u2502   \u2514\u2500\u2500 yue2_3b_int8_convrot.safetensors\n```\n\n## Report Issue\n\n[Report a template issue](https://github.com/Comfy-Org/workflow_templates/issues/new/choose)"},"color":"#222","bgcolor":"#000"},{"id":1,"type":"CheckpointLoaderSimple","pos":[-200,120],"size":[520,130],"flags":{},"order":0,"mode":0,"properties":{"Node name for S&R":"CheckpointLoaderSimple","models":[{"name":"ace_music_v1_flash_int8_convrot.safetensors","url":"https://huggingface.co/Comfy-Org/ACE-Music-V1-Flash/resolve/main/checkpoints/ace_music_v1_flash_int8_convrot.safetensors","hash":"488199ccb20e60b094a89b4f0a1e3a1d490a474e82eafe81ccb7c8baaa7fa71f","hash_type":"SHA256","directory":"checkpoints"}]},"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","slot_index":0,"links":[]},{"name":"CLIP","type":"CLIP","slot_index":1,"links":[1,6]},{"name":"VAE","type":"VAE","slot_index":2,"links":[]}],"widgets_values":["ace_music_v1_flash_int8_convrot.safetensors"],"widgets_values_named":{"ckpt_name":"ace_music_v1_flash_int8_convrot.safetensors"}},{"id":26,"type":"CheckpointLoaderSimple","pos":[-200,350],"size":[520,130],"flags":{},"order":1,"mode":0,"properties":{"Node name for S&R":"CheckpointLoaderSimple","models":[{"name":"yue2_3b_int8_convrot.safetensors","url":"https://huggingface.co/Comfy-Org/YuE2/resolve/main/checkpoints/yue2_3b_int8_convrot.safetensors","directory":"checkpoints"}]},"inputs":[],"outputs":[{"name":"MODEL","type":"MODEL","slot_index":0,"links":[20]},{"name":"CLIP","type":"CLIP","slot_index":1,"links":[13]},{"name":"VAE","type":"VAE","slot_index":2,"links":[24]}],"widgets_values":["yue2_3b_int8_convrot.safetensors"],"widgets_values_named":{"ckpt_name":"yue2_3b_int8_convrot.safetensors"}},{"id":2,"type":"PrimitiveStringMultiline","pos":[-200,660],"size":[520,240],"flags":{},"order":2,"mode":0,"properties":{"Node name for S&R":"PrimitiveStringMultiline"},"inputs":[],"outputs":[{"name":"STRING","type":"STRING","slot_index":0,"links":[2,7,15]}],"title":"Caption","widgets_values":["A warm indie-folk song, 104 BPM, 4/4, G major, English-language vocals.\nClose, intimate female lead with a gentle natural vibrato, joined by a soft male harmony in the choruses.\nInstrumentation: fingerpicked acoustic guitar, upright bass, brushed drums, a warm nylon-string guitar counter-melody, gentle fiddle on the choruses and soft glockenspiel accents.\nIntro: solo fingerpicked guitar over light room tone, then upright bass and brushed kit enter for the verse. Verses stay sparse with guitar, bass and a quiet brushed snare. Choruses lift with fiddle, harmony vocals and a soft tambourine. Outro ends on the picked guitar figure with one held chord. Hopeful, sunlit, nostalgic live-room mood."],"widgets_values_named":{"value":"A warm indie-folk song, 104 BPM, 4/4, G major, English-language vocals.\nClose, intimate female lead with a gentle natural vibrato, joined by a soft male harmony in the choruses.\nInstrumentation: fingerpicked acoustic guitar, upright bass, brushed drums, a warm nylon-string guitar counter-melody, gentle fiddle on the choruses and soft glockenspiel accents.\nIntro: solo fingerpicked guitar over light room tone, then upright bass and brushed kit enter for the verse. Verses stay sparse with guitar, bass and a quiet brushed snare. Choruses lift with fiddle, harmony vocals and a soft tambourine. Outro ends on the picked guitar figure with one held chord. Hopeful, sunlit, nostalgic live-room mood."}},{"id":3,"type":"PrimitiveStringMultiline","pos":[-200,1000],"size":[520,280],"flags":{},"order":3,"mode":0,"properties":{"Node name for S&R":"PrimitiveStringMultiline"},"inputs":[],"outputs":[{"name":"STRING","type":"STRING","slot_index":0,"links":[3,8,16]}],"title":"Lyrics","widgets_values":["[Verse 1]\nMorning ferry hums against the pier\nKettles whistle in the pale blue air\nYou left a note beside the kitchen door\nHold this light until I'm home once more\n\n[Chorus]\nSing me slow, let the morning hold us\nEvery road is rolling to the sea\nWe were only ever finding daylight\nChasing what the water showed to me\n\n[Verse 2]\nLanterns swinging on the harbor wall\nRopes are tugging on the wooden hull\nPaper birds above the market square\nEvery window keeps a little prayer\n\n[Chorus]\nSing me slow, let the morning hold us\nEvery road is rolling to the sea\nWe were only ever finding daylight\nChasing what the water showed to me\n\n[Outro]\nHold this light until I'm home\nHold this light until I'm home"],"widgets_values_named":{"value":"[Verse 1]\nMorning ferry hums against the pier\nKettles whistle in the pale blue air\nYou left a note beside the kitchen door\nHold this light until I'm home once more\n\n[Chorus]\nSing me slow, let the morning hold us\nEvery road is rolling to the sea\nWe were only ever finding daylight\nChasing what the water showed to me\n\n[Verse 2]\nLanterns swinging on the harbor wall\nRopes are tugging on the wooden hull\nPaper birds above the market square\nEvery window keeps a little prayer\n\n[Chorus]\nSing me slow, let the morning hold us\nEvery road is rolling to the sea\nWe were only ever finding daylight\nChasing what the water showed to me\n\n[Outro]\nHold this light until I'm home\nHold this light until I'm home"}},{"id":4,"type":"PrimitiveFloat","pos":[-200,1380],"size":[520,80],"flags":{},"order":4,"mode":0,"properties":{"Node name for S&R":"PrimitiveFloat"},"inputs":[],"outputs":[{"name":"FLOAT","type":"FLOAT","slot_index":0,"links":[4,9]}],"title":"Maximum duration (seconds)","widgets_values":[60],"widgets_values_named":{"value":60}},{"id":5,"type":"SeedNode","pos":[-200,1560],"size":[520,90],"flags":{},"order":5,"mode":0,"properties":{"Node name for S&R":"SeedNode"},"inputs":[],"outputs":[{"name":"seed","type":"INT","slot_index":0,"links":[5,10]}],"widgets_values":[42,"fixed"],"widgets_values_named":{"seed":42,"control_after_generate":"fixed"}},{"id":6,"type":"AceMusicFlashGenerateABC","pos":[500,120],"size":[470,550],"flags":{},"order":9,"mode":0,"properties":{"Node name for S&R":"AceMusicFlashGenerateABC"},"inputs":[{"name":"clip","type":"CLIP","link":1},{"name":"caption","type":"STRING","link":2,"widget":{"name":"caption"}},{"name":"lyrics","type":"STRING","link":3,"widget":{"name":"lyrics"}},{"name":"duration","type":"FLOAT","link":4,"widget":{"name":"duration"}},{"name":"seed","type":"INT","link":5,"widget":{"name":"seed"}}],"outputs":[{"name":"abc","type":"STRING","slot_index":0,"links":[12]},{"name":"plan","type":"STRING","slot_index":1,"links":[11]}],"widgets_values":["","",60,42,"fixed",8192,"generate",1,30,0.9,1,0,0.7,30,0.9,1.005,100,2],"widgets_values_named":{"caption":"","lyrics":"","duration":60,"seed":42,"control_after_generate":"fixed","max_abc_tokens":8192,"plan_mode":"generate","plan_mode.plan_temperature":1,"plan_mode.plan_top_k":30,"plan_mode.plan_top_p":0.9,"plan_mode.plan_repetition_penalty":1,"plan_mode.plan_penalty_window":0,"abc_temperature":0.7,"abc_top_k":30,"abc_top_p":0.9,"abc_repetition_penalty":1.005,"abc_penalty_window":100,"loop_depth":2}},{"id":7,"type":"TextEncodeAceMusicFlash","pos":[500,770],"size":[470,660],"flags":{},"order":10,"mode":0,"properties":{"Node name for S&R":"TextEncodeAceMusicFlash"},"inputs":[{"name":"clip","type":"CLIP","link":6},{"name":"caption","type":"STRING","link":7,"widget":{"name":"caption"}},{"name":"lyrics","type":"STRING","link":8,"widget":{"name":"lyrics"}},{"name":"duration","type":"FLOAT","link":9,"widget":{"name":"duration"}},{"name":"seed","type":"INT","link":10,"widget":{"name":"seed"}},{"name":"plan_mode.plan","type":"STRING","link":11,"widget":{"name":"plan_mode.plan"},"shape":7},{"name":"abc","type":"STRING","link":12,"widget":{"name":"abc"},"shape":7}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","slot_index":0,"links":[14]},{"name":"seconds","type":"FLOAT","slot_index":1,"links":[]}],"widgets_values":["","",60,42,"fixed",false,"use supplied plan","","",1,100,0.95,1.2,50,0.7,30,0.9,1.005,100,2],"widgets_values_named":{"caption":"","lyrics":"","duration":60,"seed":42,"control_after_generate":"fixed","use_abc":false,"plan_mode":"use supplied plan","plan_mode.plan":"","abc":"","music_temperature":1,"music_top_k":100,"music_top_p":0.95,"music_repetition_penalty":1.2,"music_penalty_window":50,"abc_temperature":0.7,"abc_top_k":30,"abc_top_p":0.9,"abc_repetition_penalty":1.005,"abc_penalty_window":100,"loop_depth":2}},{"id":29,"type":"YuE2EncodeAceMusicFlashAudioCodes","pos":[1150,120],"size":[420,170],"flags":{},"order":12,"mode":0,"properties":{"Node name for S&R":"YuE2EncodeAceMusicFlashAudioCodes"},"inputs":[{"name":"clip","type":"CLIP","link":13},{"name":"conditioning","type":"CONDITIONING","link":14},{"name":"style","type":"STRING","link":15,"widget":{"name":"style"}},{"name":"lyrics","type":"STRING","link":16,"widget":{"name":"lyrics"}}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","slot_index":0,"links":[17,18]},{"name":"seconds","type":"FLOAT","slot_index":1,"links":[19]}],"widgets_values":["",""],"widgets_values_named":{"style":"","lyrics":""}},{"id":25,"type":"EmptyYuE2LatentAudio","pos":[1150,390],"size":[420,90],"flags":{},"order":14,"mode":0,"properties":{"Node name for S&R":"EmptyYuE2LatentAudio"},"inputs":[{"name":"seconds","type":"FLOAT","link":19,"widget":{"name":"seconds"}}],"outputs":[{"name":"LATENT","type":"LATENT","slot_index":0,"links":[22]}],"widgets_values":[120,1],"widgets_values_named":{"seconds":120,"batch_size":1}},{"id":22,"type":"ConditioningZeroOut","pos":[1150,580],"size":[420,70],"flags":{},"order":13,"mode":0,"properties":{"Node name for S&R":"ConditioningZeroOut"},"inputs":[{"name":"conditioning","type":"CONDITIONING","link":18}],"outputs":[{"name":"CONDITIONING","type":"CONDITIONING","slot_index":0,"links":[21]}]},{"id":21,"type":"KSampler","pos":[1750,120],"size":[350,280],"flags":{},"order":16,"mode":0,"properties":{"Node name for S&R":"KSampler"},"inputs":[{"name":"model","type":"MODEL","link":20},{"name":"positive","type":"CONDITIONING","link":17},{"name":"negative","type":"CONDITIONING","link":21},{"name":"latent_image","type":"LATENT","link":22}],"outputs":[{"name":"LATENT","type":"LATENT","slot_index":0,"links":[23]}],"widgets_values":[42,"fixed",32,1,"dpm_2","sgm_uniform",1],"widgets_values_named":{"seed":42,"control_after_generate":"fixed","steps":32,"cfg":1,"sampler_name":"dpm_2","scheduler":"sgm_uniform","denoise":1}},{"id":24,"type":"VAEDecodeAudio","pos":[2280,120],"size":[540,70],"flags":{},"order":18,"mode":0,"properties":{"Node name for S&R":"VAEDecodeAudio"},"inputs":[{"name":"samples","type":"LATENT","link":23},{"name":"vae","type":"VAE","link":24}],"outputs":[{"name":"AUDIO","type":"AUDIO","slot_index":0,"links":[25]}]},{"id":28,"type":"SaveAudioAdvanced","pos":[2280,290],"size":[540,190],"flags":{},"order":20,"mode":0,"properties":{"Node name for S&R":"SaveAudioAdvanced"},"inputs":[{"name":"audio","type":"AUDIO","link":25}],"outputs":[{"name":"audio","type":"AUDIO","slot_index":0,"links":[]}],"widgets_values":["audio/ace_music_flash_yue2","flac"],"widgets_values_named":{"filename_prefix":"audio/ace_music_flash_yue2","format":"flac"}}],"links":[[1,1,1,6,0,"CLIP"],[2,2,0,6,1,"STRING"],[3,3,0,6,2,"STRING"],[4,4,0,6,3,"FLOAT"],[5,5,0,6,4,"INT"],[6,1,1,7,0,"CLIP"],[7,2,0,7,1,"STRING"],[8,3,0,7,2,"STRING"],[9,4,0,7,3,"FLOAT"],[10,5,0,7,4,"INT"],[11,6,1,7,5,"STRING"],[12,6,0,7,6,"STRING"],[13,26,1,29,0,"CLIP"],[14,7,0,29,1,"CONDITIONING"],[15,2,0,29,2,"STRING"],[16,3,0,29,3,"STRING"],[17,29,0,21,1,"CONDITIONING"],[18,29,0,22,0,"CONDITIONING"],[19,29,1,25,0,"FLOAT"],[20,26,0,21,0,"MODEL"],[21,22,0,21,2,"CONDITIONING"],[22,25,0,21,3,"LATENT"],[23,21,0,24,0,"LATENT"],[24,26,2,24,1,"VAE"],[25,24,0,28,0,"AUDIO"]],"groups":[{"id":1,"title":"1 \u00b7 Models","bounding":[-230,20,580,490],"color":"#444","flags":{}},{"id":2,"title":"2 \u00b7 Inputs","bounding":[-230,560,580,1120],"color":"#3f789e","flags":{}},{"id":3,"title":"3 \u00b7 ACE Music Flash \u2014 score & music tokens","bounding":[470,20,530,1440],"color":"#444","flags":{}},{"id":4,"title":"4 \u00b7 YuE2 conditioning","bounding":[1120,20,480,660],"color":"#444","flags":{}},{"id":5,"title":"5 \u00b7 Sampling","bounding":[1720,20,410,410],"color":"#444","flags":{}},{"id":6,"title":"6 \u00b7 Audio output","bounding":[2250,20,600,490],"color":"#3f789e","flags":{}}],"config":{},"extra":{"ds":{"scale":0.32,"offset":[970,90]},"frontendVersion":"1.62.3"},"version":0.4},"utility_kandinsky_imagesr_2_0_upscale_image":{"id":"4ade4788-5595-4741-9971-0f4eb6853b9f","revision":0,"last_node_id":24,"last_link_id":44,"nodes":[{"id":3,"type":"LoadImage","pos":[-280,80],"size":[420,470],"flags":{},"order":0,"mode":0,"properties":{"Node name for S&R":"LoadImage"},"inputs":[],"outputs":[{"name":"IMAGE","type":"IMAGE","links":[5,29]},{"name":"MASK","type":"MASK","links":null}],"widgets_values":["blue_gold_macaw.png","image"],"widgets_values_named":{"image":"blue_gold_macaw.png","upload":"image"}},{"id":20,"type":"SaveImage","pos":[710,80],"size":[440,510],"flags":{},"order":4,"mode":0,"properties":{"Node name for S&R":"SaveImage"},"inputs":[{"name":"images","type":"IMAGE","link":30}],"outputs":[{"name":"images","type":"IMAGE","links":[44]}],"widgets_values":["utility_kandinsky_imagesr_2_0_upscale_image"],"widgets_values_named":{"filename_prefix":"utility_kandinsky_imagesr_2_0_upscale_image"}},{"id":21,"type":"ImageCompare","pos":[1200,80],"size":[440,780],"flags":{},"order":5,"mode":0,"properties":{"Node name for S&R":"ImageCompare"},"inputs":[{"name":"image_a","shape":7,"type":"IMAGE","link":5},{"name":"image_b","shape":7,"type":"IMAGE","link":44}],"outputs":[],"widgets_values":[],"widgets_values_named":{}},{"id":22,"type":"MarkdownNote","pos":[-930,80],"size":[530,420],"flags":{},"order":1,"mode":0,"properties":{},"inputs":[],"outputs":[],"title":"Kandinsky ImageSR 2.0","widgets_values":["## Input Asset\n\n[blue_gold_macaw.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/blue_gold_macaw.png)\n\n## About this workflow\n\nKandinsky ImageSR 2.0 enhances an image without a text prompt. This template uses the smaller INT8 ConvRot weights. It first resizes the image, then uses the FLUX.1 VAE to encode it. A single diffusion step predicts fine texture. After decoding, the workflow matches the colors to the original.\n\n## Settings and limits\n\n- **Upscale factor** \u2014 choose 1 to enhance at the original size, 2 or 4 to enlarge. At 4\u00d7, the output has 16 times as many pixels.\n- **Creativity** (0\u20138) \u2014 start at 4. Higher values can invent detail. Lower it for text, faces or logos and check them in **Compare Images**.\n- **Enable tiling** reduces peak memory use. Start with 1024 px tiles and 256 px overlap to soften seams.\n- Lower **Color match strength** to keep more of the model's colors.\n\nUse **Enter subgraph** to inspect each step."],"widgets_values_named":{"text":"## Input Asset\n\n[blue_gold_macaw.png](https://raw.githubusercontent.com/Comfy-Org/workflow_templates/refs/heads/main/input/blue_gold_macaw.png)\n\n## About this workflow\n\nKandinsky ImageSR 2.0 enhances an image without a text prompt. This template uses the smaller INT8 ConvRot weights. It first resizes the image, then uses the FLUX.1 VAE to encode it. A single diffusion step predicts fine texture. After decoding, the workflow matches the colors to the original.\n\n## Settings and limits\n\n- **Upscale factor** \u2014 choose 1 to enhance at the original size, 2 or 4 to enlarge. At 4\u00d7, the output has 16 times as many pixels.\n- **Creativity** (0\u20138) \u2014 start at 4. Higher values can invent detail. Lower it for text, faces or logos and check them in **Compare Images**.\n- **Enable tiling** reduces peak memory use. Start with 1024 px tiles and 256 px overlap to soften seams.\n- Lower **Color match strength** to keep more of the model's colors.\n\nUse **Enter subgraph** to inspect each step."},"color":"#222","bgcolor":"#000"},{"id":23,"type":"MarkdownNote","pos":[-930,570],"size":[530,390],"flags":{},"order":2,"mode":0,"properties":{},"inputs":[],"outputs":[],"title":"Model Links","widgets_values":["- [kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot)\n\n**diffusion_models**\n\n- [Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot/resolve/main/Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors) (3.7 GB)\n\n**vae**\n\n- [ae.safetensors](https://huggingface.co/Comfy-Org/z_image_turbo/resolve/main/split_files/vae/ae.safetensors) (319.8 MB)\n\n### Model storage\n\n```\nComfyUI/models/\n\u251c\u2500\u2500 diffusion_models/\n\u2502   \u2514\u2500\u2500 Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors\n\u2514\u2500\u2500 vae/\n    \u2514\u2500\u2500 ae.safetensors\n```\n\n## Report Issue\n\n[Report a template issue](https://github.com/Comfy-Org/workflow_templates/issues/new/choose)"],"widgets_values_named":{"text":"- [kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot)\n\n**diffusion_models**\n\n- [Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot/resolve/main/Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors) (3.7 GB)\n\n**vae**\n\n- [ae.safetensors](https://huggingface.co/Comfy-Org/z_image_turbo/resolve/main/split_files/vae/ae.safetensors) (319.8 MB)\n\n### Model storage\n\n```\nComfyUI/models/\n\u251c\u2500\u2500 diffusion_models/\n\u2502   \u2514\u2500\u2500 Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors\n\u2514\u2500\u2500 vae/\n    \u2514\u2500\u2500 ae.safetensors\n```\n\n## Report Issue\n\n[Report a template issue](https://github.com/Comfy-Org/workflow_templates/issues/new/choose)"},"color":"#222","bgcolor":"#000"},{"id":24,"type":"547a5c26-6d75-44d8-8c43-7eed22eef9bc","pos":[190,80],"size":[450,410],"flags":{},"order":3,"mode":0,"properties":{"previewExposures":[]},"inputs":[{"name":"image","type":"IMAGE","link":29}],"outputs":[{"name":"image","type":"IMAGE","links":[30]}],"widgets_values":[4,4,"bicubic",false,1024,1024,256,"wavelet",1,"per_frame","Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors","ae.safetensors"],"widgets_values_named":{"value":4,"creativity":4,"upscale_method":"bicubic","switch":false,"tile_width":1024,"tile_height":1024,"value_1":256,"method":"wavelet","strength":1,"source_stats":"per_frame","unet_name":"Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors","vae_name":"ae.safetensors"}}],"links":[[5,3,0,21,0,"IMAGE"],[30,24,0,20,0,"IMAGE"],[44,20,0,21,1,"IMAGE"],[29,3,0,24,0,"IMAGE"]],"groups":[],"definitions":{"subgraphs":[{"id":"547a5c26-6d75-44d8-8c43-7eed22eef9bc","version":1,"state":{"lastGroupId":5,"lastNodeId":24,"lastLinkId":44,"lastRerouteId":0},"revision":0,"config":{},"name":"Kandinsky ImageSR 2.0 Upscale","inputNode":{"id":-10,"bounding":[200,510,128,100]},"outputNode":{"id":-20,"bounding":[3600,512,128,68]},"inputs":[{"id":"8dbe631e-29b9-440b-9cf6-ce94945b89f1","name":"image","type":"IMAGE","linkIds":[4,6],"localized_name":"image","pos":[328.0843375451203,540.0112589770528]},{"id":"995a61fd-9fad-4c9b-98b6-d0fd6534a432","name":"value","type":"FLOAT","linkIds":[32],"pos":[328.0843375451203,564.0132915330504],"label":"Upscale factor"},{"id":"fc85564e-e3ee-4bcc-8d85-d996d0a75b90","name":"creativity","type":"FLOAT","linkIds":[33],"pos":[328.0843375451203,592.0098849959425],"label":"Creativity"},{"id":"5c07f7b5-40c3-4b5f-aa96-9c6144d83a6f","name":"upscale_method","type":"COMBO","linkIds":[35],"pos":[328.0843375451203,620.0064784588345],"label":"Resize method"},{"id":"85660ebc-a529-43d5-9ee0-475b8177a9c4","name":"switch","type":"BOOLEAN","linkIds":[38],"pos":[328.0843375451203,648.0030461700277],"label":"Enable tiling"},{"id":"0d9bc6e7-d05c-48ec-a3ec-e8e76a96706d","name":"tile_width","type":"INT","linkIds":[36],"pos":[328.0843375451203,675.9996653846187],"label":"Tile width (px)"},{"id":"002ce959-d729-4612-9dd3-c1fab01b9277","name":"tile_height","type":"INT","linkIds":[37],"pos":[328.0843375451203,703.9962899271472],"label":"Tile height (px)"},{"id":"07cfee31-0817-4435-adb6-768c01c15839","name":"value_1","type":"INT","linkIds":[34],"pos":[328.0843375451203,731.9928523104028],"label":"Tile overlap (px)"},{"id":"a9d0c4a7-76a2-4873-ab24-bb72e48f8443","name":"method","type":"COMBO","linkIds":[39],"pos":[328.0843375451203,759.9894457732948],"label":"Color match method"},{"id":"48872c53-959e-4f36-97ad-86b2f79bf6b0","name":"strength","type":"FLOAT","linkIds":[41],"pos":[328.0843375451203,783.9915094089291],"label":"Color match strength"},{"id":"a3e7f022-7e70-485d-b0d3-1c60a4fc53d6","name":"source_stats","type":"COMFY_DYNAMICCOMBO_V3","linkIds":[40],"pos":[328.0843375451203,807.9935677166256],"label":"Frame statistics"},{"id":"3cab1a4f-7957-4280-9f7e-8b048ad1681b","name":"unet_name","type":"COMBO","linkIds":[42],"pos":[328.0843375451203,835.9901043481823],"label":"Upscale model"},{"id":"c93a6ef7-b9fe-4758-88bb-5739888eb849","name":"vae_name","type":"COMBO","linkIds":[43],"pos":[328.0843375451203,863.9867546424098],"label":"VAE"}],"outputs":[{"id":"e3045d5a-605d-4945-bd0d-01d9bc0497ec","name":"image","type":"IMAGE","linkIds":[27],"localized_name":"image","pos":[3599.99982424394,541.999956327282]}],"widgets":[],"nodes":[{"id":1,"type":"UNETLoader","pos":[640,130],"size":[420,120],"flags":{},"order":0,"mode":0,"properties":{"Node name for S&R":"UNETLoader","models":[{"name":"Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors","url":"https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot/resolve/main/Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors","directory":"diffusion_models"}]},"inputs":[{"localized_name":"unet_name","name":"unet_name","type":"COMBO","widget":{"name":"unet_name"},"link":42}],"outputs":[{"localized_name":"MODEL","name":"MODEL","type":"MODEL","links":[1]}],"widgets_values":["Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors","default"],"widgets_values_named":{"unet_name":"Kandinsky-ImageSR-2.0-INT8-ConvRot.safetensors","weight_dtype":"default"}},{"id":2,"type":"VAELoader","pos":[640,360],"size":[420,90],"flags":{},"order":1,"mode":0,"properties":{"Node name for S&R":"VAELoader","models":[{"name":"ae.safetensors","url":"https://huggingface.co/Comfy-Org/z_image_turbo/resolve/main/split_files/vae/ae.safetensors","directory":"vae"}]},"inputs":[{"localized_name":"vae_name","name":"vae_name","type":"COMBO","widget":{"name":"vae_name"},"link":43}],"outputs":[{"localized_name":"VAE","name":"VAE","type":"VAE","links":[2,3]}],"title":"Load VAE (FLUX.1)","widgets_values":["ae.safetensors"],"widgets_values_named":{"vae_name":"ae.safetensors"}},{"id":4,"type":"PrimitiveFloat","pos":[1240,200],"size":[340,80],"flags":{},"order":2,"mode":0,"properties":{"Node name for S&R":"PrimitiveFloat"},"inputs":[{"localized_name":"value","name":"value","type":"FLOAT","widget":{"name":"value"},"link":32}],"outputs":[{"localized_name":"FLOAT","name":"FLOAT","type":"FLOAT","links":[7,8]}],"title":"Float (Scale)","widgets_values":[4],"widgets_values_named":{"value":4},"color":"#322","bgcolor":"#533"},{"id":5,"type":"PrimitiveInt","pos":[1240,640],"size":[340,110],"flags":{},"order":3,"mode":0,"properties":{"Node name for S&R":"PrimitiveInt"},"inputs":[{"localized_name":"value","name":"value","type":"INT","widget":{"name":"value"},"link":34}],"outputs":[{"localized_name":"INT","name":"INT","type":"INT","links":[9,10]}],"title":"Int (Tile overlap)","widgets_values":[256,"fixed"],"widgets_values_named":{"value":256,"control_after_generate":"fixed"}},{"id":11,"type":"KandinskyImageSRScheduler","pos":[1240,430],"size":[340,110],"flags":{},"order":7,"mode":0,"properties":{"Node name for S&R":"KandinskyImageSRScheduler"},"inputs":[{"localized_name":"scale","name":"scale","type":"FLOAT","widget":{"name":"scale"},"link":8},{"localized_name":"creativity","name":"creativity","type":"FLOAT","widget":{"name":"creativity"},"link":33}],"outputs":[{"localized_name":"SIGMAS","name":"SIGMAS","type":"SIGMAS","links":[19]}],"widgets_values":[4,4],"widgets_values_named":{"scale":4,"creativity":4}},{"id":6,"type":"ImageScaleBy","pos":[1750,150],"size":[320,100],"flags":{},"order":9,"mode":0,"properties":{"Node name for S&R":"ImageScaleBy"},"inputs":[{"localized_name":"image","name":"image","type":"IMAGE","link":4},{"localized_name":"upscale_method","name":"upscale_method","type":"COMBO","widget":{"name":"upscale_method"},"link":35},{"localized_name":"scale_by","name":"scale_by","type":"FLOAT","widget":{"name":"scale_by"},"link":7}],"outputs":[{"localized_name":"IMAGE","name":"IMAGE","type":"IMAGE","links":[11,12,13]}],"widgets_values":["bicubic",4],"widgets_values_named":{"upscale_method":"bicubic","scale_by":4}},{"id":7,"type":"SplitImageToTileList","pos":[1750,350],"size":[320,150],"flags":{},"order":10,"mode":0,"properties":{"Node name for S&R":"SplitImageToTileList"},"inputs":[{"localized_name":"image","name":"image","type":"IMAGE","link":13},{"localized_name":"tile_width","name":"tile_width","type":"INT","widget":{"name":"tile_width"},"link":36},{"localized_name":"tile_height","name":"tile_height","type":"INT","widget":{"name":"tile_height"},"link":37},{"localized_name":"overlap","name":"overlap","type":"INT","widget":{"name":"overlap"},"link":9}],"outputs":[{"localized_name":"IMAGE","name":"IMAGE","shape":6,"type":"IMAGE","links":[14]}],"widgets_values":[1024,1024,256],"widgets_values_named":{"tile_width":1024,"tile_height":1024,"overlap":256}},{"id":19,"type":"ComfySwitchNode","pos":[1750,600],"size":[320,110],"flags":{},"order":17,"mode":0,"properties":{"Node name for S&R":"ComfySwitchNode"},"inputs":[{"localized_name":"switch","name":"switch","type":"BOOLEAN","widget":{"name":"switch"},"link":38},{"localized_name":"on_false","name":"on_false","shape":7,"type":"IMAGE","link":11},{"localized_name":"on_true","name":"on_true","shape":7,"type":"IMAGE","link":14}],"outputs":[{"localized_name":"output","name":"output","type":"IMAGE","links":[17]}],"title":"If/Else Switch (Tiling)","widgets_values":[false],"widgets_values_named":{"switch":false}},{"id":8,"type":"GetImageSize","pos":[1750,830],"size":[320,130],"flags":{},"order":11,"mode":0,"properties":{"Node name for S&R":"GetImageSize"},"inputs":[{"localized_name":"image","name":"image","type":"IMAGE","link":12}],"outputs":[{"localized_name":"width","name":"width","type":"INT","links":[15]},{"localized_name":"height","name":"height","type":"INT","links":[16]},{"localized_name":"batch_size","name":"batch_size","type":"INT","links":null}]},{"id":10,"type":"ConditioningEmpty","pos":[2240,280],"size":[310,80],"flags":{},"order":4,"mode":0,"properties":{"Node name for S&R":"ConditioningEmpty"},"inputs":[],"outputs":[{"localized_name":"CONDITIONING","name":"CONDITIONING","type":"CONDITIONING","links":[18]}]},{"id":12,"type":"KSamplerSelect","pos":[2240,440],"size":[300,70],"flags":{},"order":5,"mode":0,"properties":{"Node name for S&R":"KSamplerSelect"},"inputs":[],"outputs":[{"localized_name":"SAMPLER","name":"SAMPLER","type":"SAMPLER","links":[20]}],"widgets_values":["euler"],"widgets_values_named":{"sampler_name":"euler"}},{"id":9,"type":"VAEEncode","pos":[2240,770],"size":[300,70],"flags":{},"order":12,"mode":0,"properties":{"Node name for S&R":"VAEEncode"},"inputs":[{"localized_name":"pixels","name":"pixels","type":"IMAGE","link":17},{"localized_name":"vae","name":"vae","type":"VAE","link":2}],"outputs":[{"localized_name":"LATENT","name":"LATENT","type":"LATENT","links":[21]}]},{"id":14,"type":"BasicGuider","pos":[2240,610],"size":[300,70],"flags":{},"order":8,"mode":0,"properties":{"Node name for S&R":"BasicGuider"},"inputs":[{"localized_name":"model","name":"model","type":"MODEL","link":1},{"localized_name":"conditioning","name":"conditioning","type":"CONDITIONING","link":18}],"outputs":[{"localized_name":"GUIDER","name":"GUIDER","type":"GUIDER","links":[23]}]},{"id":13,"type":"DisableNoise","pos":[2600,200],"size":[300,70],"flags":{},"order":6,"mode":0,"properties":{"Node name for S&R":"DisableNoise"},"inputs":[],"outputs":[{"localized_name":"NOISE","name":"NOISE","type":"NOISE","links":[22]}]},{"id":15,"type":"SamplerCustomAdvanced","pos":[2600,360],"size":[300,140],"flags":{},"order":13,"mode":0,"properties":{"Node name for S&R":"SamplerCustomAdvanced"},"inputs":[{"localized_name":"noise","name":"noise","type":"NOISE","link":22},{"localized_name":"guider","name":"guider","type":"GUIDER","link":23},{"localized_name":"sampler","name":"sampler","type":"SAMPLER","link":20},{"localized_name":"sigmas","name":"sigmas","type":"SIGMAS","link":19},{"localized_name":"latent_image","name":"latent_image","type":"LATENT","link":21}],"outputs":[{"localized_name":"output","name":"output","type":"LATENT","links":[24]},{"localized_name":"denoised_output","name":"denoised_output","type":"LATENT","links":null}]},{"id":16,"type":"VAEDecode","pos":[2600,600],"size":[300,70],"flags":{},"order":14,"mode":0,"properties":{"Node name for S&R":"VAEDecode"},"inputs":[{"localized_name":"samples","name":"samples","type":"LATENT","link":24},{"localized_name":"vae","name":"vae","type":"VAE","link":3}],"outputs":[{"localized_name":"IMAGE","name":"IMAGE","type":"IMAGE","links":[25]}]},{"id":17,"type":"ImageMergeTileList","pos":[2600,770],"size":[300,140],"flags":{},"order":15,"mode":0,"properties":{"Node name for S&R":"ImageMergeTileList"},"inputs":[{"localized_name":"image_list","name":"image_list","type":"IMAGE","link":25},{"localized_name":"final_width","name":"final_width","type":"INT","widget":{"name":"final_width"},"link":15},{"localized_name":"final_height","name":"final_height","type":"INT","widget":{"name":"final_height"},"link":16},{"localized_name":"overlap","name":"overlap","type":"INT","widget":{"name":"overlap"},"link":10}],"outputs":[{"localized_name":"IMAGE","name":"IMAGE","type":"IMAGE","links":[26]}],"widgets_values":[1024,1024,256],"widgets_values_named":{"final_width":1024,"final_height":1024,"overlap":256}},{"id":18,"type":"ColorTransfer","pos":[3060,190],"size":[440,126],"flags":{},"order":16,"mode":0,"properties":{"Node name for S&R":"ColorTransfer"},"inputs":[{"localized_name":"image_target","name":"image_target","type":"IMAGE","link":26},{"localized_name":"image_ref","name":"image_ref","type":"IMAGE","link":6},{"localized_name":"method","name":"method","type":"COMBO","widget":{"name":"method"},"link":39},{"localized_name":"source_stats","name":"source_stats","type":"COMFY_DYNAMICCOMBO_V3","widget":{"name":"source_stats"},"link":40},{"localized_name":"strength","name":"strength","type":"FLOAT","widget":{"name":"strength"},"link":41}],"outputs":[{"localized_name":"image","name":"image","type":"IMAGE","links":[27]}],"widgets_values":["wavelet","per_frame",1],"widgets_values_named":{"method":"wavelet","source_stats":"per_frame","strength":1}}],"groups":[{"id":1,"title":"1. Image & Models","bounding":[580,20,550,470],"color":"#3f789e","flags":{}},{"id":2,"title":"2. Upscale Settings","bounding":[1170,20,480,1052],"color":"#A88","flags":{}},{"id":3,"title":"3. Resize & Tiling","bounding":[1680,20,460,1052],"color":"#3f789e","flags":{}},{"id":4,"title":"4. Detail Restoration","bounding":[2170,20,800,1052],"color":"#3f789e","flags":{}},{"id":5,"title":"5. Color Match & Output","bounding":[3000,20,540,390],"color":"#3f789e","flags":{}}],"links":[{"id":8,"origin_id":4,"origin_slot":0,"target_id":11,"target_slot":0,"type":"FLOAT"},{"id":7,"origin_id":4,"origin_slot":0,"target_id":6,"target_slot":2,"type":"FLOAT"},{"id":13,"origin_id":6,"origin_slot":0,"target_id":7,"target_slot":0,"type":"IMAGE"},{"id":9,"origin_id":5,"origin_slot":0,"target_id":7,"target_slot":3,"type":"INT"},{"id":11,"origin_id":6,"origin_slot":0,"target_id":19,"target_slot":1,"type":"IMAGE"},{"id":14,"origin_id":7,"origin_slot":0,"target_id":19,"target_slot":2,"type":"IMAGE"},{"id":12,"origin_id":6,"origin_slot":0,"target_id":8,"target_slot":0,"type":"IMAGE"},{"id":17,"origin_id":19,"origin_slot":0,"target_id":9,"target_slot":0,"type":"IMAGE"},{"id":2,"origin_id":2,"origin_slot":0,"target_id":9,"target_slot":1,"type":"VAE"},{"id":1,"origin_id":1,"origin_slot":0,"target_id":14,"target_slot":0,"type":"MODEL"},{"id":18,"origin_id":10,"origin_slot":0,"target_id":14,"target_slot":1,"type":"CONDITIONING"},{"id":22,"origin_id":13,"origin_slot":0,"target_id":15,"target_slot":0,"type":"NOISE"},{"id":23,"origin_id":14,"origin_slot":0,"target_id":15,"target_slot":1,"type":"GUIDER"},{"id":20,"origin_id":12,"origin_slot":0,"target_id":15,"target_slot":2,"type":"SAMPLER"},{"id":19,"origin_id":11,"origin_slot":0,"target_id":15,"target_slot":3,"type":"SIGMAS"},{"id":21,"origin_id":9,"origin_slot":0,"target_id":15,"target_slot":4,"type":"LATENT"},{"id":24,"origin_id":15,"origin_slot":0,"target_id":16,"target_slot":0,"type":"LATENT"},{"id":3,"origin_id":2,"origin_slot":0,"target_id":16,"target_slot":1,"type":"VAE"},{"id":25,"origin_id":16,"origin_slot":0,"target_id":17,"target_slot":0,"type":"IMAGE"},{"id":15,"origin_id":8,"origin_slot":0,"target_id":17,"target_slot":1,"type":"INT"},{"id":16,"origin_id":8,"origin_slot":1,"target_id":17,"target_slot":2,"type":"INT"},{"id":10,"origin_id":5,"origin_slot":0,"target_id":17,"target_slot":3,"type":"INT"},{"id":27,"origin_id":18,"origin_slot":0,"target_id":-20,"target_slot":0,"type":"IMAGE"},{"id":26,"origin_id":17,"origin_slot":0,"target_id":18,"target_slot":0,"type":"IMAGE"},{"id":4,"origin_id":-10,"origin_slot":0,"target_id":6,"target_slot":0,"type":"IMAGE"},{"id":6,"origin_id":-10,"origin_slot":0,"target_id":18,"target_slot":1,"type":"IMAGE"},{"id":32,"origin_id":-10,"origin_slot":1,"target_id":4,"target_slot":0,"type":"FLOAT"},{"id":33,"origin_id":-10,"origin_slot":2,"target_id":11,"target_slot":1,"type":"FLOAT"},{"id":34,"origin_id":-10,"origin_slot":7,"target_id":5,"target_slot":0,"type":"INT"},{"id":35,"origin_id":-10,"origin_slot":3,"target_id":6,"target_slot":1,"type":"COMBO"},{"id":36,"origin_id":-10,"origin_slot":5,"target_id":7,"target_slot":1,"type":"INT"},{"id":37,"origin_id":-10,"origin_slot":6,"target_id":7,"target_slot":2,"type":"INT"},{"id":38,"origin_id":-10,"origin_slot":4,"target_id":19,"target_slot":0,"type":"BOOLEAN"},{"id":39,"origin_id":-10,"origin_slot":8,"target_id":18,"target_slot":2,"type":"COMBO"},{"id":40,"origin_id":-10,"origin_slot":10,"target_id":18,"target_slot":3,"type":"COMFY_DYNAMICCOMBO_V3"},{"id":41,"origin_id":-10,"origin_slot":9,"target_id":18,"target_slot":4,"type":"FLOAT"},{"id":42,"origin_id":-10,"origin_slot":11,"target_id":1,"target_slot":0,"type":"COMBO"},{"id":43,"origin_id":-10,"origin_slot":12,"target_id":2,"target_slot":0,"type":"COMBO"}],"extra":{}}]},"config":{},"extra":{"ds":{"scale":0.5,"offset":[1040,100]},"frontendVersion":"1.61.21","VHS_latentpreview":false,"VHS_latentpreviewrate":0,"VHS_MetadataImage":true,"VHS_KeepIntermediate":true},"version":0.4},"Muse_Glimmer_1_5_30B":{"revision":0,"last_node_id":6,"last_link_id":3,"nodes":[{"id":1,"type":"CLIPLoader","pos":[-820.0000811524385,3579.99989518941],"size":[430,150],"flags":{},"order":0,"mode":0,"showAdvanced":false,"inputs":[],"outputs":[{"name":"CLIP","type":"CLIP","links":[1]}],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"CLIPLoader"},"widgets_values":["","stable_diffusion","default"]},{"id":3,"type":"TextGenerateV2","pos":[-310,3580],"size":[430,482.65625],"flags":{},"order":3,"mode":0,"inputs":[{"name":"clip","type":"CLIP","link":1},{"name":"images.image1","type":"IMAGE","link":null},{"name":"images.image2","type":"IMAGE","link":null},{"name":"videos.video1","type":"IMAGE","link":null},{"name":"audios.audio1","type":"AUDIO","link":null},{"name":"system_prompt","type":"STRING","link":null}],"outputs":[{"name":"generated_text","type":"STRING","links":[3]},{"name":"thinking","type":"STRING","links":null}],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"TextGenerateV2"},"widgets_values":["Write a short description of a coastal town at sunset.",256,"on",0.7,64,0.95,0.05,1.05,0,0,false,true,"auto"]},{"id":4,"type":"PreviewAny","pos":[179.99985675588255,3579.99989518941],"size":[500,600],"flags":{},"order":4,"mode":0,"inputs":[{"name":"source","type":"*","link":3}],"outputs":[],"properties":{"enableTabs":false,"tabWidth":65,"tabXOffset":10,"hasSecondTab":false,"secondTabText":"Send Back","secondTabOffset":80,"secondTabWidth":65,"cnr_id":"comfy-core","ver":"0.18.1","Node name for S&R":"PreviewAny"},"widgets_values":[null,null,null]},{"id":6,"type":"MarkdownNote","pos":[-1420,3580],"size":[560,680],"flags":{},"order":2,"mode":0,"inputs":[],"outputs":[],"properties":{},"widgets_values":["Choose a Muse-Glimmer-1.5-30B text encoder installed on a compatible ComfyUI host. The loader detects the architecture from the weights."],"color":"#222","bgcolor":"#000"}],"links":[[1,1,0,3,0,"CLIP"],[3,3,0,4,0,"STRING"]],"groups":[],"config":{},"extra":{"ds":{"scale":0.637255983510033,"offset":[1670.5994309815867,-3061.81244596459]},"frontendVersion":"1.42.8","VHS_latentpreview":false,"VHS_latentpreviewrate":0,"VHS_MetadataImage":true,"VHS_KeepIntermediate":true},"version":0.4}}};
const help38={"UNETLoader": "Choose diffusion weights only. For a separate encoder and VAE, select components from the same model family.", "CLIPLoader": "Choose the corresponding text encoder and model type. Z-Image uses lumina2. A text encoder does not replace diffusion weights.", "KSampler": "For a comparison, fix the seed and keep sampling parameters unchanged. In Local Lab, timestep_cache controls approximate reuse. A connected Forecast Cache node takes precedence.", "KandinskyImageSRScheduler": "Set scale to the enlargement factor. Higher creativity generates more detail. Keep tile overlap consistent through merging.", "ConditioningEmpty": "For prompt-free models such as Kandinsky ImageSR. No text encoder is needed.", "TextGenerateV2": "Choose a matching encoder in CLIP Loader. Muse-Glimmer requires a compatible host. Qwen speculative decoding requires matching bundled draft weights and host support.", "ByteDance2TextToVideoNode": "Choose the Seedance Flash variant for fast video generation. Check the price before queuing this API node.", "TopazImageEnhanceV2": "Select a supported enhancement model and check output dimensions and API charges before queuing.", "AceMusicFlashGenerateABC": "Use matching ACE Music Flash and Yue2 checkpoints for the audio code workflow."};

function describe38(defs) {
 for(const [key,help] of Object.entries(help38)){
  const node=defs[key];
  if(node && !(node.description||'').includes(help)) node.description=[node.description,help].filter(Boolean).join(' ');
 }
 return defs;
}
function templates38(index,defs,local){
 const items=local?packaged38.local:packaged38.host;
 const names=Object.keys(items).filter(key=>{
  const g=items[key], sub=g.definitions?.subgraphs||[];
  if(key==='Muse_Glimmer_1_5_30B'){
   const names=defs.CLIPLoader?.input?.required?.clip_name?.[0];
   const file=Array.isArray(names)&&names.find(v=>/muse.*glimmer/i.test(v));
   if(!file)return false;
   g.nodes.find(n=>n.type==='CLIPLoader').widgets_values[0]=file;
  }
  return [g,...sub].every(graph=>graph.nodes.every(n=>defs[n.type]||['MarkdownNote','Note','Reroute'].includes(n.type)||sub.some(s=>s.id===n.type)));
 });
 return names.length?{...index,Comfier_1_0_40:names}:index;
}
function packagedUrl38(route){
 const match=/^\/workflow_templates\/Comfier_1_0_40\/([A-Za-z0-9_-]+)\.json$/.exec(route);
 if(!match)return;
 const graph=packaged38.local[match[1]]||packaged38.host[match[1]];
 if(graph?.nodes)return 'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(graph));
}
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./workspaceAuthStore-Y8UVH0yZ.js","./layoutStore-CZsuzg91.js","./rolldown-runtime-xtsTai4I.js","./vendor-datadog-DudeEV66.js","./vendor-other-BPEcPQTD.js","./vendor-three-DQpYrwAh.js","./vendor-vue-core-C1utdb0s.js","./vendor-zod-TMj9Wsdv.js","./vendor-tiptap-BT_4t92m.js","./requestAuth-YeU5GIXc.js","./vendor-vueuse-BxKIIsKg.js","./telemetry-IkzvF0TI.js","./zod.gen-C09SPgBJ.js","./vendor-axios-QnwcNXlY.js","./types-t0xJOOCt.js","./vendor-sentry-zSXGkMPN.js","./reportError-LG-zfbNw.js","./hostTelemetryEnabled-BZ3GL1Cu.js","./remoteConfig-DwMQrLli.js","./vendor-firebase-B37L--zT.js","./toastStore-CTfykAzG.js","./desktopHostSession-IrokPizE.js","./vendor-i18n-BZvE7WBQ.js","./i18n-C3J-ToPr.js","./formatUtil-DuxXRy1z.js","./commands-BcZ6fU3-.js","./main-BfqkkuXX.js","./nodeDefs-CFOSmIZi.js","./settings-B3DInspu.js","./comfyApi-CYSC9hA6.js","./types-ColLjFnz.js","./useFeatureFlags-DAoj_aDd.js","./dialog.variants-PsJk1wgr.js","./ssoRequired-BkQMvdnz.js","./dialogStore-B0GYyals.js","./DialogPortal-B3D-ZhO6.js","./vendor-reka-ui-tdehH9A1.js","./src-DI1bBfrb.js","./Button-j0oCzR82.js","./refreshRemoteConfig-D9UzqP0h.js","./vendor-primevue-C3d0HJ53.js","./systemStatsStore-3gc4cifl.js","./useImageQuiet-Ded8W_Zd.js","./vendor-markdown-CtxqRwKg.js","./useModalLiftedZIndex-BuehUvPe.js","./NumberFieldInput-CILJZ6M6.js","./colorUtil-BzdMMd-Y.js","./vendor-yjs-D9X62SBd.js","./markdownRendererUtil-6g3t5X63.js","./downloadUtil-Bysc7OZ_.js","./SingleSelect-CS2DGZzk.js","./widgetTypes-CisWqKm9.js","./Switch-BAw3-YcG.js","./Input-Cx8jjgHK.js","./SelectValue-BYMnIcxq.js","./Loader-CwKhrtFX.js","./_plugin-vue_export-helper-DEKQMRQ4.js","./creditsUtil-BWj6bywK.js","./useExternalLink-CXT6uu6Z.js","./envUtil-2Z8ainL3.js","./vendor-other-DODGPXtn.css","./layoutStore-Nbgrgm8u.css","./telemetry-_gZuOwgM.js"])))=>i.map(i=>d[i]);
import { r as __name } from "./rolldown-runtime-xtsTai4I.js";
import { a as __vitePreload } from "./vendor-datadog-DudeEV66.js";
import { Dt as trimEnd, wt as get } from "./vendor-other-BPEcPQTD.js";
import { t as COMFY_CLIENT } from "./requestAuth-YeU5GIXc.js";
import { Bt as shallowRef, Lt as ref } from "./vendor-vue-core-C1utdb0s.js";
import "./vendor-vueuse-BxKIIsKg.js";
import { n as useTelemetry } from "./telemetry-IkzvF0TI.js";
import { C as unknownType, S as unionType, T as ZodIssueCode, _ as objectType, b as stringType, c as booleanType, f as enumType, g as numberType, h as nullType, m as literalType, o as anyType, p as lazyType, s as arrayType, t as fromZodError, u as custom, x as tupleType, y as recordType } from "./vendor-zod-TMj9Wsdv.js";
import { $ as zWebSessionUser, A as zGetEmbeddingsResponse, B as zPostAssetsFromWorkflowResponse, C as zDeleteSessionResponse, D as zExchangeTokenResponse, E as zErrorResponse, I as zJobEntry, K as zRevokeAllSessionsResponse, N as zGetSessionResponse, _ as zCreateSessionResponse, j as zGetExtensionsResponse } from "./zod.gen-C09SPgBJ.js";
import { n as AxiosHeaders, r as axios } from "./vendor-axios-QnwcNXlY.js";
import { i as addBreadcrumb } from "./vendor-sentry-zSXGkMPN.js";
import { n as reportError } from "./reportError-LG-zfbNw.js";
import { s as remoteConfig, u as remoteConfigState } from "./remoteConfig-DwMQrLli.js";
import { n as getDevOverride } from "./hostTelemetryEnabled-BZ3GL1Cu.js";
import { _ as signOut, a as browserPopupRedirectResolver, b as initializeApp, d as initializeAuth, f as onAuthStateChanged, g as signInWithPopup, h as signInWithEmailAndPassword, i as browserLocalPersistence, l as getAuth, m as sendPasswordResetEmail, n as GithubAuthProvider, o as browserSessionPersistence, p as onIdTokenChanged, r as GoogleAuthProvider, s as createUserWithEmailAndPassword, u as indexedDBLocalPersistence, v as updatePassword, x as FirebaseError, y as getApps } from "./vendor-firebase-B37L--zT.js";
import { t as useToastStore } from "./toastStore-CTfykAzG.js";
//#region src/comfier/mediaCodec.js
var directSources = /* @__PURE__ */ new Map();
var videoFile = /\.(?:mp4|m4v|mov|mkv|webm|avi)(?:$|[?#])/i;
function h264(value) {
	try {
		var url = new URL(String(value || ""), document.baseURI);
		var filename = url.searchParams.get("filename") || decodeURIComponent(url.pathname.split("/").pop() || "");
		var preview = url.searchParams.get("preview") || "";
		if (!videoFile.test(filename) || !/^webp(?:;|$)/i.test(preview)) return null;
		url.searchParams.set("preview", "h264");
		return url.href;
	} catch (ignore) {
		return null;
	}
}
function mp4ViewVideo(value) {
	try {
		var url = new URL(String(value || ""), document.baseURI);
		var filename = url.searchParams.get("filename") || decodeURIComponent(url.pathname.split("/").pop() || "");
		return /\/(?:api\/)?viewvideo\/?$/i.test(url.pathname) && /\.(?:mp4|m4v|mov)$/i.test(filename);
	} catch (ignore) {
		return false;
	}
}
function sourceInfo(value) {
	try {
		var url = new URL(String(value || ""), document.baseURI);
		var filename = url.searchParams.get("filename") || decodeURIComponent(url.pathname.split("/").pop() || "");
		return {
			url,
			filename,
			key: url.origin + "\n" + filename + "\n" + (url.searchParams.get("subfolder") || "")
		};
	} catch (ignore) {
		return null;
	}
}
function rememberDirect(value) {
	var info = sourceInfo(value);
	if (!info || !videoFile.test(info.filename) || !/\/(?:api\/)?view\/?$/i.test(info.url.pathname)) return;
	var format = info.url.searchParams.get("format") || "";
	if (info.url.searchParams.get("type") === "temp" && /^video\/h264-mp4$/i.test(format)) directSources.set(info.key, String(value));
}
function directFor(value) {
	var info = sourceInfo(value);
	return info && /\/(?:api\/)?viewvideo\/?$/i.test(info.url.pathname) ? directSources.get(info.key) || null : null;
}
function mediaSource(value, type) {
	if (!value || typeof document === "undefined") return {
		src: value,
		type
	};
	rememberDirect(value);
	const direct = directFor(value);
	const rewritten = h264(value);
	return {
		src: direct || rewritten || value,
		type: direct || sourceInfo(value)?.url.searchParams.get("type") === "temp" && sourceInfo(value)?.url.searchParams.get("format") === "video/h264-mp4" ? void 0 : rewritten || mp4ViewVideo(value) ? "video/mp4" : type
	};
}
function mediaRoute(value) {
	return mediaSource(value).src;
}
function resetMediaSources() {
	directSources.clear();
}
var clientFeatureFlags_default = {
	supports_preview_metadata: true,
	supports_manager_v4_ui: true,
	supports_progress_text_metadata: true
};
//#endregion
//#region src/platform/auth/authCredential.ts
var HEADER_CREDENTIAL = {
	Authorization: "bearer",
	"X-API-KEY": "api-key"
};
/** The credential kind an auth header carries; `none` when it carries neither. */
function authCredentialOf(header) {
	if (header === null) return "none";
	const headerKey = Object.keys(HEADER_CREDENTIAL).find((key) => key in header);
	return headerKey === void 0 ? "none" : HEADER_CREDENTIAL[headerKey];
}
/**
* Delivers a credential kind to a diagnostics callback without letting the
* callback affect the request: telemetry must fail open.
*/
function notifyAuthCredential(callback, credential) {
	try {
		callback?.(credential);
	} catch (error) {
		console.warn("onAuthCredential callback failed:", error);
	}
}
//#endregion
//#region src/platform/auth/session/sessionMediaUrl.ts
var MEDIA_ROUTE = /^(?:\/api)?\/(?:view|viewvideo|vhs\/viewvideo|vhs\/viewaudio|assets\/[^/?#]+\/content)(?:\?|$)/;
/**
* Names the workspace on a media route, which an image or video tag loads
* without headers; absent means the personal workspace.
*/
function scopeMediaRoute(route, workspaceId) {
	if (!workspaceId || !MEDIA_ROUTE.test(route)) return route;
	if (/[?&]workspace_id=/.test(route)) return route;
	return `${route}${route.includes("?") ? "&" : "?"}workspace_id=${encodeURIComponent(workspaceId)}`;
}
//#endregion
//#region packages/account-core/src/core/ssoRequired.ts
/**
* ingest's 403 `code` for an account or workspace an SSO organization holds,
* reached with a credential that is not an SSO sign-in. Every route answers
* it, anonymous ones included.
*/
var SSO_REQUIRED_SERVER_CODE = "sso_required";
function isSsoRequiredRefusal(status, body) {
	return status === 403 && zErrorResponse.safeParse(body).data?.code === "sso_required";
}
/**
* The organization whose SSO the refusal asks for, when ingest names one. A
* workspace accepts only its own organization's sign-in, so this outranks the
* organization the email's domain would discover.
*/
function ssoRequiredOrganizationId(body) {
	return zErrorResponse.safeParse(body).data?.organization_id || void 0;
}
//#endregion
//#region packages/account-core/src/core/exchange.ts
/**
* The pure token exchange: POST the signed-in identity's Firebase token to
* the workspace JWT endpoint, parse the generated contract, and return a
* usable credential or a coded failure. No state, no storage, no identity
* ownership — the caller owns all of that and passes the request body (an
* empty body resolves the personal workspace; `{ workspace_id }` targets
* one). Cancelable by the caller's signal and bounded by a timeout, which
* the production store's timer-scheduled callers did not need.
*/
var CredentialResponseSchema = zExchangeTokenResponse;
/** 401/403/404 carry their own codes; everything else is one failure bucket. */
function codeForResponse(status) {
	if (status === 401) return "INVALID_FIREBASE_TOKEN";
	if (status === 403) return "ACCESS_DENIED";
	if (status === 404) return "WORKSPACE_NOT_FOUND";
	return "TOKEN_EXCHANGE_FAILED";
}
/** Only a 403's body is read: it tells an SSO refusal from any other. */
async function codeForRefusal(response, signal) {
	const code = codeForResponse(response.status);
	if (code !== "ACCESS_DENIED") return code;
	let body;
	try {
		body = await abortable(response.json(), signal);
	} catch {
		return code;
	}
	return isSsoRequiredRefusal(response.status, body) ? "SSO_REQUIRED" : code;
}
function abortable(promise, signal) {
	if (signal.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));
	return new Promise((resolve, reject) => {
		const onAbort = () => reject(new DOMException("Aborted", "AbortError"));
		signal.addEventListener("abort", onAbort, { once: true });
		promise.then((value) => {
			signal.removeEventListener("abort", onAbort);
			resolve(value);
		}, (error) => {
			signal.removeEventListener("abort", onAbort);
			reject(error);
		});
	});
}
async function exchangeToken(user, request) {
	const { exchangeUrl, body, fetchImpl, signal, timeoutMs, now } = request;
	if (signal?.aborted) return {
		status: "error",
		code: "TOKEN_EXCHANGE_FAILED"
	};
	const controller = new AbortController();
	const abort = () => controller.abort();
	signal?.addEventListener("abort", abort, { once: true });
	const timeout = setTimeout(() => controller.abort(), timeoutMs);
	try {
		let idToken;
		try {
			idToken = await abortable(user.getIdToken(), controller.signal);
		} catch (error) {
			return {
				status: "error",
				code: !controller.signal.aborted && typeof error === "object" && error !== null && "code" in error && error.code === "NOT_AUTHENTICATED" ? "NOT_AUTHENTICATED" : "TOKEN_EXCHANGE_FAILED"
			};
		}
		let response;
		try {
			response = await fetchImpl(exchangeUrl, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${idToken}`,
					"Content-Type": "application/json"
				},
				body: JSON.stringify(body),
				signal: controller.signal
			});
		} catch {
			return {
				status: "error",
				code: "TOKEN_EXCHANGE_FAILED"
			};
		}
		if (!response.ok) return {
			status: "error",
			code: await codeForRefusal(response, controller.signal),
			httpStatus: response.status
		};
		let rawBody;
		try {
			rawBody = await abortable(response.json(), controller.signal);
		} catch {
			return {
				status: "error",
				code: "TOKEN_EXCHANGE_FAILED",
				httpStatus: response.status
			};
		}
		const parsed = CredentialResponseSchema.safeParse(rawBody);
		if (!parsed.success) return {
			status: "error",
			code: "TOKEN_EXCHANGE_FAILED",
			httpStatus: response.status
		};
		const expiresAt = Date.parse(parsed.data.expires_at);
		if (Number.isNaN(expiresAt) || parsed.data.token === "" || expiresAt <= now()) return {
			status: "error",
			code: "TOKEN_EXCHANGE_FAILED",
			httpStatus: response.status
		};
		return {
			status: "ok",
			session: {
				token: parsed.data.token,
				expiresAt,
				uid: user.uid,
				workspace: parsed.data.workspace,
				role: parsed.data.role,
				permissions: parsed.data.permissions
			}
		};
	} finally {
		clearTimeout(timeout);
		signal?.removeEventListener("abort", abort);
	}
}
//#endregion
//#region packages/account-core/src/core/credentialCache.ts
/** The generated contract for POST /api/auth/token, never a local copy of it. */
var CachedCredentialSchema = CredentialResponseSchema.omit({ expires_at: true }).extend({
	token: stringType().min(1),
	expiresAt: numberType().finite(),
	uid: stringType(),
	/** The workspace target the credential was minted for; absent = personal. */
	target: stringType().optional()
});
function toCredential(data) {
	return {
		token: data.token,
		expiresAt: data.expiresAt,
		uid: data.uid,
		workspace: data.workspace,
		role: data.role,
		permissions: data.permissions
	};
}
function encodeCached(session, target) {
	return JSON.stringify({
		...session,
		target
	});
}
function decodeCached(raw, uid) {
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return;
	}
	const result = CachedCredentialSchema.safeParse(parsed);
	if (!result.success || result.data.uid !== uid) return void 0;
	return {
		credential: toCredential(result.data),
		target: result.data.target
	};
}
function decodeAdopted(message) {
	const parsed = CachedCredentialSchema.safeParse(message);
	return parsed.success ? toCredential(parsed.data) : void 0;
}
var DEFAULT_FRESH_MARGIN_MS = 3e5;
function isCredentialFresh(session, now, freshMarginMs = DEFAULT_FRESH_MARGIN_MS) {
	return session.expiresAt - now > freshMarginMs;
}
/**
* The live credential is authoritative; storage is recovery state, not a
* competing source. Candidates are consulted in the order given (memory
* first, then storage) for this exact uid and target, and the first fresh one
* wins — expiry must not override this (a rejected token can outlive its
* shorter-lived replacement), and a target-less read must never adopt a team
* session.
*/
function selectFreshCredential(candidates, uid, target, now, freshMarginMs) {
	for (const supply of candidates) {
		const candidate = supply();
		if (candidate?.credential?.uid === uid && candidate.target === target && isCredentialFresh(candidate.credential, now, freshMarginMs)) return candidate.credential;
	}
}
function createCredentialCache(storage) {
	return {
		read(uid) {
			let raw;
			try {
				raw = storage.read();
			} catch {
				return;
			}
			return raw === null ? void 0 : decodeCached(raw, uid);
		},
		write(session, target) {
			try {
				storage.write(encodeCached(session, target));
			} catch {}
		},
		clear() {
			try {
				storage.clear();
			} catch {}
		}
	};
}
//#endregion
//#region packages/account-core/src/core/requestTimeout.ts
/** Joins the caller's signal with an abort after `timeoutMs`, if one is set. */
function timedSignal(signal, timeoutMs) {
	if (timeoutMs === void 0) return {
		signal,
		release: () => void 0
	};
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	return {
		signal: signal ? AbortSignal.any([signal, controller.signal]) : controller.signal,
		release: () => clearTimeout(timer)
	};
}
//#endregion
//#region packages/account-core/src/core/sessionTokenMint.ts
/**
* Workspace tokens for services that cannot read the session cookie. The
* session mints one at `POST /auth/token` on first use, and each token is
* reused per (session user, workspace) until it nears expiry. Failures come
* back as web-session codes; nothing here retries or signs out.
*/
var SessionTokenError = class extends Error {
	failure;
	constructor(failure) {
		super(`Workspace token mint failed: ${failure.code}`);
		this.failure = failure;
		this.name = "SessionTokenError";
	}
};
var DEFAULT_REFRESH_BUFFER_MS = 6e4;
var MAX_RETRY_AFTER_MS = 6e5;
var STATUS_RULES = {
	401: {
		byServerCode: {
			session_expired: "SESSION_EXPIRED",
			session_revoked: "SESSION_REVOKED",
			TOKEN_REVOKED: "SESSION_REVOKED"
		},
		fallback: "NO_SESSION"
	},
	403: {
		byServerCode: {
			csrf_invalid: "CSRF_STALE",
			workspace_access_denied: "WORKSPACE_ACCESS_DENIED",
			[SSO_REQUIRED_SERVER_CODE]: "SSO_REQUIRED"
		},
		fallback: "SESSION_REQUEST_REFUSED"
	},
	/** The workspace is unknown, deleted, or not the user's: one remedy. */
	404: {
		byServerCode: { NOT_FOUND: "WORKSPACE_ACCESS_DENIED" },
		fallback: "SESSION_REQUEST_REFUSED"
	}
};
var zServerCode = zErrorResponse.pick({ code: true });
function failure$1(code, httpStatus, serverCode) {
	return {
		status: "error",
		code,
		retryable: code === "SESSION_UNAVAILABLE",
		...httpStatus === void 0 ? {} : { httpStatus },
		...serverCode === void 0 ? {} : { serverCode }
	};
}
__name(failure$1, "failure");
async function readJson$1(response) {
	try {
		return await response.json();
	} catch {
		return;
	}
}
__name(readJson$1, "readJson");
/** Retry-After is delay-seconds or an HTTP-date; either is capped. */
function retryAfterMs(value, nowMs) {
	if (value === null) return void 0;
	const seconds = Number(value);
	const delayMs = Number.isFinite(seconds) ? seconds * 1e3 : Date.parse(value) - nowMs;
	return delayMs > 0 ? Math.min(delayMs, MAX_RETRY_AFTER_MS) : void 0;
}
function rateLimited(response, nowMs) {
	const limited = failure$1("SESSION_UNAVAILABLE", response.status);
	const waitMs = retryAfterMs(response.headers.get("Retry-After"), nowMs);
	return waitMs === void 0 ? limited : {
		...limited,
		retryAfterMs: waitMs
	};
}
function codeFor(status, serverCode) {
	const rule = STATUS_RULES[status];
	if (rule === void 0) return "SESSION_REQUEST_REFUSED";
	return rule.byServerCode[serverCode ?? ""] ?? rule.fallback;
}
function classifyFailure(response, body, nowMs) {
	const { status } = response;
	if (status === 429) return rateLimited(response, nowMs);
	if (status >= 500) return failure$1("SESSION_UNAVAILABLE", status);
	const parsed = zServerCode.safeParse(body);
	const serverCode = parsed.success ? parsed.data.code : void 0;
	return failure$1(codeFor(status, serverCode), status, serverCode);
}
function createSessionTokenMint({ apiBaseUrl, fetchImpl, getSession, now = Date.now, refreshBufferMs = DEFAULT_REFRESH_BUFFER_MS, timeoutMs }) {
	const tokenUrl = `${apiBaseUrl.replace(/\/+$/, "")}/auth/token`;
	/** Keyed by workspace; every entry belongs to `cacheOwner`. */
	const cache = /* @__PURE__ */ new Map();
	const inFlight = /* @__PURE__ */ new Map();
	let cacheOwner;
	/** Bumped on every owner change, so an older owner's answer never lands. */
	let ownerGeneration = 0;
	let rateLimit;
	function adoptOwner(userId) {
		if (cacheOwner === userId) return;
		cacheOwner = userId;
		ownerGeneration += 1;
		cache.clear();
		inFlight.clear();
		rateLimit = void 0;
	}
	async function request(session, workspaceId) {
		const { signal, release } = timedSignal(void 0, timeoutMs);
		try {
			const response = await fetchImpl(tokenUrl, {
				method: "POST",
				credentials: "include",
				headers: {
					"Content-Type": "application/json",
					"X-Comfy-Client": COMFY_CLIENT,
					"X-CSRF-Token": session.csrfToken,
					...workspaceId === void 0 ? {} : { "X-Comfy-Workspace-ID": workspaceId }
				},
				body: JSON.stringify(workspaceId === void 0 ? {} : { workspace_id: workspaceId }),
				signal
			});
			const body = await readJson$1(response);
			if (signal?.aborted) return failure$1("SESSION_UNAVAILABLE");
			return response.ok ? credentialFrom(session, response.status, body) : classifyFailure(response, body, now());
		} catch {
			return failure$1("SESSION_UNAVAILABLE");
		} finally {
			release();
		}
	}
	function credentialFrom(session, status, body) {
		const parsed = zExchangeTokenResponse.safeParse(body);
		const expiresAt = parsed.success ? Date.parse(parsed.data.expires_at) : NaN;
		if (!parsed.success || parsed.data.token === "" || !(expiresAt > now())) return failure$1("SESSION_UNAVAILABLE", status);
		return {
			status: "ok",
			credential: {
				token: parsed.data.token,
				expiresAt: Math.min(expiresAt, session.expiresAt),
				uid: session.user.id,
				workspace: parsed.data.workspace,
				role: parsed.data.role,
				permissions: parsed.data.permissions
			}
		};
	}
	function commit(workspaceId, generation, result) {
		if (generation !== ownerGeneration) return;
		if (result.status === "ok") {
			cache.set(workspaceId, result.credential);
			return;
		}
		if (result.httpStatus === 401) cache.clear();
		if (result.retryAfterMs !== void 0) rateLimit = {
			until: now() + result.retryAfterMs,
			failure: result
		};
	}
	async function mint(workspaceId) {
		const session = getSession();
		adoptOwner(session?.user.id);
		if (session === void 0) return failure$1("NO_SESSION");
		const userId = session.user.id;
		const cached = cache.get(workspaceId);
		if (cached && isCredentialFresh(cached, now(), refreshBufferMs)) return {
			status: "ok",
			credential: cached
		};
		if (rateLimit && now() < rateLimit.until) return rateLimit.failure;
		const joined = inFlight.get(workspaceId);
		if (joined) return joined;
		const generation = ownerGeneration;
		const running = request(session, workspaceId).then((result) => {
			if (inFlight.get(workspaceId) === running) inFlight.delete(workspaceId);
			const current = getSession();
			if (current === void 0) return failure$1("NO_SESSION");
			if (current.user.id !== userId) return failure$1("IDENTITY_CHANGED");
			commit(workspaceId, generation, result);
			return result;
		});
		inFlight.set(workspaceId, running);
		return running;
	}
	function remint(workspaceId) {
		if (!inFlight.has(workspaceId)) cache.delete(workspaceId);
		return mint(workspaceId);
	}
	return {
		mint,
		remint,
		async getWorkspaceToken(workspaceId) {
			const result = await mint(workspaceId);
			if (result.status === "ok") return result.credential.token;
			throw new SessionTokenError(result);
		}
	};
}
//#endregion
//#region packages/account-core/src/core/webSession.ts
/**
* Client for the shared web session on ingest (`/api/auth/session*`). It only
* sends and classifies: retries, boot rules, and sign-out belong to callers.
* Identity proof is an opaque string from the caller, so no provider leaks in.
*/
var UNAUTHORIZED_CODES = {
	no_session: "NO_SESSION",
	session_expired: "SESSION_EXPIRED",
	session_revoked: "SESSION_REVOKED",
	TOKEN_REVOKED: "SESSION_REVOKED"
};
var FORBIDDEN_CODES = {
	csrf_invalid: "CSRF_STALE",
	workspace_access_denied: "WORKSPACE_ACCESS_DENIED",
	[SSO_REQUIRED_SERVER_CODE]: "SSO_REQUIRED"
};
function failure(code, httpStatus, serverCode) {
	return {
		status: "error",
		code,
		retryable: code === "SESSION_UNAVAILABLE",
		...httpStatus === void 0 ? {} : { httpStatus },
		...serverCode === void 0 ? {} : { serverCode }
	};
}
/** Adds `has_personal_workspace` until ingest-types carries it. */
var zSessionResponse = zGetSessionResponse.extend({ user: zWebSessionUser.extend({ has_personal_workspace: booleanType().optional() }) });
async function readJson(response) {
	try {
		return await response.json();
	} catch {
		return;
	}
}
/** Classifies an ingest refusal the way every session call does. */
function classifyWebSessionFailure(status, body) {
	if (status === 429 || status >= 500) return failure("SESSION_UNAVAILABLE", status);
	const parsed = zErrorResponse.safeParse(body);
	if (!parsed.success) return failure("SESSION_REQUEST_REFUSED", status);
	const serverCode = parsed.data.code;
	return failure(status === 401 ? UNAUTHORIZED_CODES[serverCode] ?? "NO_SESSION" : status === 403 ? FORBIDDEN_CODES[serverCode] ?? "SESSION_REQUEST_REFUSED" : "SESSION_REQUEST_REFUSED", status, serverCode);
}
async function send(options, path, init) {
	const { signal, release } = timedSignal(options.signal, options.timeoutMs);
	try {
		const response = await options.fetchImpl(`${options.apiBaseUrl.replace(/\/+$/, "")}${path}`, {
			...init,
			credentials: "include",
			signal
		});
		const body = await readJson(response);
		if (signal?.aborted) return failure("SESSION_UNAVAILABLE");
		const { status } = response;
		return response.ok ? {
			status,
			body
		} : classifyWebSessionFailure(status, body);
	} catch {
		return failure("SESSION_UNAVAILABLE");
	} finally {
		release();
	}
}
async function readWebSession(options, { expectedUserId } = {}) {
	const sent = await send(options, "/auth/session", {
		method: "GET",
		cache: "no-store"
	});
	if ("code" in sent) return sent;
	const { status } = sent;
	const parsed = zSessionResponse.safeParse(sent.body);
	if (!parsed.success) return failure("SESSION_UNAVAILABLE", status);
	const { user, csrf_token, expires_at, absolute_expires_at } = parsed.data;
	if (expectedUserId !== void 0 && user.id !== expectedUserId) return failure("IDENTITY_CHANGED", status);
	return {
		status: "ok",
		session: {
			user: {
				id: user.id,
				email: user.email,
				name: user.name,
				emailVerified: user.email_verified,
				signInProvider: user.sign_in_provider,
				hasPersonalWorkspace: user.has_personal_workspace
			},
			csrfToken: csrf_token,
			expiresAt: Date.parse(expires_at),
			absoluteExpiresAt: Date.parse(absolute_expires_at)
		}
	};
}
/**
* Creates the session, then reads it back for the user and CSRF token. A
* failure to produce the proof is the provider's error and propagates.
*/
async function createWebSession(options, getIdentityProof, { expectedUserId } = {}) {
	const sent = await send(options, "/auth/session", {
		method: "POST",
		headers: { Authorization: `Bearer ${await getIdentityProof()}` }
	});
	if ("code" in sent) return sent;
	const parsed = zCreateSessionResponse.safeParse(sent.body);
	if (!parsed.success || !parsed.data.success) return failure("SESSION_UNAVAILABLE", sent.status);
	return readWebSession(options, { expectedUserId });
}
/** Sends no CSRF token: sign-out must work against a dead session. */
async function deleteWebSession(options) {
	const sent = await send(options, "/auth/session", { method: "DELETE" });
	if ("code" in sent) return sent;
	const parsed = zDeleteSessionResponse.safeParse(sent.body);
	if (!parsed.success || !parsed.data.success) return failure("SESSION_UNAVAILABLE", sent.status);
	return { status: "ok" };
}
/**
* Signs the user out of every device with the session cookie alone. Only a
* body the contract recognises is ok: the caller tells the user every device
* is signed out on that answer.
*/
async function revokeAllWebSessions(options, csrfToken) {
	const sent = await send(options, "/auth/sessions/revoke-all", {
		method: "POST",
		headers: {
			"X-Comfy-Client": COMFY_CLIENT,
			"X-CSRF-Token": csrfToken
		}
	});
	if ("code" in sent) return sent;
	if (!zRevokeAllSessionsResponse.safeParse(sent.body).success) return failure("SESSION_UNAVAILABLE", sent.status);
	return { status: "ok" };
}
//#endregion
//#region src/platform/auth/session/webSessionFetch.ts
/** A workspace-token mint failure whose message is localized user-facing copy. */
var WebSessionTokenError = class extends SessionTokenError {
	cause;
	constructor(original, message) {
		super(original.failure);
		this.message = message;
		this.name = "WebSessionTokenError";
		this.cause = original;
	}
};
async function refusalCode(response) {
	if (response.status !== 403) return void 0;
	const body = await response.clone().json().catch(() => void 0);
	return classifyWebSessionFailure(response.status, body).code;
}
/**
* Sends one ingest request on the session cookie. `csrf_invalid` is the one
* refusal a fresh token can fix, so it is retried once for the same user and
* workspace; `workspace_access_denied` drops that workspace and is returned
* as is, never replayed elsewhere; `sso_required` is reported and returned.
*/
async function fetchOnWebSession(url, init, scope, ports) {
	const send = async (current) => {
		const { headers, credentials } = await ports.authorize({
			kind: "session",
			session: current.session
		}, {
			target: "ingest",
			method: init.method ?? "GET",
			workspaceId: current.workspaceId
		});
		const merged = new Headers(init.headers);
		for (const [name, value] of Object.entries(headers)) merged.set(name, value);
		return fetch(url, {
			...init,
			headers: merged,
			credentials
		});
	};
	const response = await send(scope);
	const code = await refusalCode(response);
	if (code === "WORKSPACE_ACCESS_DENIED" && scope.workspaceId !== void 0) ports.workspaceDenied(scope.workspaceId);
	if (code === "SSO_REQUIRED") ports.ssoRequired(scope);
	if (code !== "CSRF_STALE" || init.body instanceof ReadableStream) return response;
	const fresh = await ports.refresh(scope);
	return fresh ? send(fresh) : response;
}
var provided;
/** Set while the web session is on for this page load; returns its release. */
function provideWebSessionRequests(requests) {
	provided = requests;
	return () => {
		if (provided === requests) provided = void 0;
	};
}
function webSessionRequests() {
	return provided;
}
/** True when the session is on and this tab is signed in on it. */
async function signedInOnWebSession() {
	return await provided?.scope() !== void 0;
}
/** Sends on the signed-in session, or undefined when this tab is not on it. */
async function webSessionSend() {
	const requests = webSessionRequests();
	if (!requests) return void 0;
	const scope = await requests.scope();
	return scope && ((url, init) => requests.send(url, init, scope));
}
/** Undefined unless the session is on and this tab is signed in on it. */
async function webSessionResourceHeader() {
	const requests = provided;
	if (!requests) return void 0;
	const scope = await requests.scope();
	return scope && requests.authorizeResource(scope);
}
/**
* Single gate for the reactive guard: a cloud build with `unified_cloud_auth`
* ON. Memoizes the feature-flag accessor so the hot `fetchApi` path does not
* build a fresh reactive proxy per request (the cached getter still reflects
* live flag changes), and is reused at every cloud request seam so the gate
* cannot be forgotten on a new call site.
*/
async function shouldRemintCloudRequest() {
	return false;
}
/**
* Re-mints the unified Cloud JWT once from the current Firebase identity and
* returns the fresh token, or `null` when there is nothing to retry with: no
* active unified session, or the re-mint failed. A permanent auth failure is
* surfaced + torn down inside `remintUnifiedOnce` (error toast + session clear,
* matching the proactive refresh path); the `catch` here only guards an
* unexpected throw (e.g. a chunk-load failure or no active Pinia), which it
* reports as `auth_unified_remint_unexpected`. Either way `null` makes the
* caller surface its original 401 unchanged.
*/
async function tryRemintToken(expectedToken) {
	try {
		const { useWorkspaceAuthStore } = await __vitePreload(async () => {
			const { useWorkspaceAuthStore } = await import("./workspaceAuthStore-Y8UVH0yZ.js");
			return { useWorkspaceAuthStore };
		}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61]), import.meta.url);
		return await useWorkspaceAuthStore().remintUnifiedOnce(expectedToken);
	} catch (err) {
		reportError(err, {
			surface: "auth",
			errorType: "auth_unified_remint_unexpected",
			tags: {
				failure_kind: "caught_unexpected",
				feature_area: "auth",
				operation: "auth",
				outcome: "failed"
			},
			level: "error"
		});
		return null;
	}
}
function trackRetry(transport, outcome, finalStatus, failureReason) {
	useTelemetry()?.trackUnifiedAuthRetry({
		transport,
		outcome,
		...finalStatus !== void 0 && { final_status: finalStatus },
		...failureReason !== void 0 && { failure_reason: failureReason }
	});
}
function trackRetryResponse(transport, status) {
	trackRetry(transport, status < 400 ? "succeeded" : "failed", status, status < 400 ? void 0 : "retry_rejected");
}
function bearerToken(authorization) {
	if (typeof authorization !== "string") return;
	return authorization.startsWith("Bearer ") ? authorization.slice(7) : void 0;
}
function fetchRequestHeaders(input, init) {
	if (init.headers !== void 0) return new Headers(init.headers);
	return input instanceof Request ? new Headers(input.headers) : new Headers();
}
/**
* Issues a `fetch` and, on a `401`, re-mints the unified Cloud JWT once and
* retries the request exactly once with the fresh token. A persistent `401`
* (or a `null` re-mint) surfaces the original Response unchanged — no retry
* loop. Requires a replayable body: a one-shot `ReadableStream` body cannot be
* replayed, so such a request surfaces its original `401` without a retry (no
* current cloud caller sends one).
*
* `shouldRetryOn401` is the caller's gate (see {@link shouldRemintCloudRequest}):
* flag-OFF traffic returns after a single `fetch` and never enters the re-mint
* path, so the legacy cascade stays untouched for instant rollback.
*
* `retrySignalLifecycle`, when supplied, ends the initial fetch's timeout
* before re-minting and creates a fresh signal immediately before the retry.
*/
async function fetchWithUnifiedRemint(input, init, shouldRetryOn401, retrySignalLifecycle) {
	const retryInput = shouldRetryOn401 && input instanceof Request && input.body !== null ? input.clone() : input;
	const response = await fetch(input, init);
	if (response.status === 403 && false);
	if (!shouldRetryOn401 || response.status !== 401) return response;
	if (init.body instanceof ReadableStream) {
		console.warn("fetchWithUnifiedRemint: a ReadableStream body is not replayable; surfacing the original 401");
		trackRetry("fetch", "failed", response.status, "non_replayable_body");
		return response;
	}
	const requestHeaders = fetchRequestHeaders(input, init);
	const expectedToken = bearerToken(requestHeaders.get("Authorization"));
	if (!expectedToken) {
		trackRetry("fetch", "failed", response.status, "missing_bearer");
		return response;
	}
	retrySignalLifecycle?.clearInitialTimeout();
	const token = await tryRemintToken(expectedToken);
	if (!token) {
		trackRetry("fetch", "failed", response.status, "remint_failed");
		return response;
	}
	const headers = requestHeaders;
	headers.set("Authorization", `Bearer ${token}`);
	const retryInit = retrySignalLifecycle ? {
		...init,
		headers,
		signal: retrySignalLifecycle.createSignal()
	} : {
		...init,
		headers
	};
	try {
		const retryResponse = await fetch(retryInput, retryInit);
		trackRetryResponse("fetch", retryResponse.status);
		return retryResponse;
	} catch (error) {
		trackRetry("fetch", "failed", void 0, "retry_request_failed");
		throw error;
	}
}
function isRetriableUnauthorized(error) {
	if (!axios.isAxiosError(error)) return false;
	const config = error.config;
	if (!config || config.__unifiedRetried || config.__skipUnifiedRemint) return false;
	return error.response?.status === 401;
}
async function presentSsoRefusal(error) {}
/**
* Installs a response interceptor that gives a cloud axios client the same
* reactive 401 guard as {@link fetchWithUnifiedRemint}: a single re-mint + a
* single retry on `401`, surfacing a persistent `401` unchanged. A strict
* no-op while `unified_cloud_auth` is OFF — the original error rejects exactly
* as it does today.
*/
function attachUnifiedRemintInterceptor(client) {
	client.interceptors.response.use((response) => response, async (error) => {
		await presentSsoRefusal(error);
		if (!isRetriableUnauthorized(error) || !await shouldRemintCloudRequest()) throw error;
		const expectedToken = bearerToken(new AxiosHeaders(error.config.headers).get("Authorization"));
		if (!expectedToken) {
			trackRetry("axios", "failed", 401, "missing_bearer");
			throw error;
		}
		const token = await tryRemintToken(expectedToken);
		if (!token) {
			trackRetry("axios", "failed", 401, "remint_failed");
			throw error;
		}
		const { config } = error;
		const headers = new AxiosHeaders(config.headers);
		headers.set("Authorization", `Bearer ${token}`);
		try {
			const retryResponse = await client.request({
				...config,
				headers,
				__unifiedRetried: true
			});
			trackRetryResponse("axios", retryResponse.status);
			return retryResponse;
		} catch (retryError) {
			const finalStatus = axios.isAxiosError(retryError) ? retryError.response?.status : void 0;
			trackRetry("axios", "failed", finalStatus, finalStatus !== void 0 ? "retry_rejected" : "retry_request_failed");
			throw retryError;
		}
	});
}
//#endregion
//#region packages/account-core/src/core/identity.ts
/**
* The brand is a compile-time gate only: `createSessionClient` rejects an
* unbranded port in the type system, and no runtime check remains. The
* package's own identity entries mint it, and `./testing` deliberately
* re-exports the minter as `createTestIdentity` so a suite can brand a fake.
*/
var identityBrand = Symbol("@comfyorg/account-core identity");
function brandIdentity(port) {
	return {
		...port,
		[identityBrand]: true
	};
}
//#endregion
//#region packages/account-core/src/firebaseAuthError.ts
/**
* The user or their browser dismissed/blocked the popup — an outcome to warn
* about and retry on a fresh gesture, never an app fault.
*/
var POPUP_DISMISSED_CODES = [
	"auth/popup-closed-by-user",
	"auth/cancelled-popup-request",
	"auth/popup-blocked"
];
/**
* The origin is not on the Firebase authorized-domains list (or a continue
* URI is unauthorized): auth cannot work here at all until configuration
* changes, so the host should say so rather than offer a retry.
*/
var UNAUTHORIZED_DOMAIN_CODES = [
	"auth/unauthorized-domain",
	"auth/invalid-dynamic-link-domain",
	"auth/unauthorized-continue-uri"
];
function isFirebaseAuthErrorLike(error) {
	return typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" && error.code.startsWith("auth/") && "message" in error && typeof error.message === "string";
}
function classifyAuthError(error) {
	if (!isFirebaseAuthErrorLike(error)) return { kind: "unknown" };
	if (UNAUTHORIZED_DOMAIN_CODES.includes(error.code)) return {
		kind: "unauthorized-domain",
		code: error.code
	};
	if (error.message.toLowerCase().includes("signup_blocked")) return {
		kind: "signup-blocked",
		code: error.code
	};
	if (POPUP_DISMISSED_CODES.includes(error.code)) return {
		kind: "popup-dismissed",
		code: error.code
	};
	return {
		kind: "auth",
		code: error.code
	};
}
/**
* The cloud app's toast-severity policy for classified auth failures: a
* dismissed popup is the user changing their mind, not an application
* error; everything else alarms.
*/
function severityForAuthError(classification) {
	return classification.kind === "popup-dismissed" ? "warn" : "error";
}
/** Resolved to the invalid-credential line whatever table is in play. */
var ENUMERATION_NEUTRAL_CODES = /* @__PURE__ */ new Set(["auth/user-not-found", "auth/wrong-password"]);
/**
* The detail copy for a classified failure, resolved against the host copy:
* a code the table knows gets its own line, anything else the generic line, a
* blocked sign-up its named copy. The user-not-found / wrong-password pair
* collapses to the invalid-credential line so a sign-in attempt can never
* reveal whether an email has an account. Unauthorized domains need the
* host's domain and support address, which the host interpolates itself.
*/
function authErrorMessage(classification, copy) {
	switch (classification.kind) {
		case "signup-blocked": return copy.signupBlocked;
		case "popup-dismissed":
		case "auth":
			if (ENUMERATION_NEUTRAL_CODES.has(classification.code)) return copy["auth/invalid-credential"] ?? copy.generic;
			return copy[classification.code] ?? copy.generic;
		case "unauthorized-domain":
		case "unknown": return copy.generic;
	}
}
//#endregion
//#region packages/account-core/src/firebase/popupWatch.ts
/** Frequent enough to feel immediate; one `closed` read per tick. */
var CLOSED_POLL_MS = 100;
var attemptsByProvider = /* @__PURE__ */ new WeakMap();
var attemptsByEventId = /* @__PURE__ */ new Map();
var wrappedManagers = /* @__PURE__ */ new WeakSet();
var observedAuths = /* @__PURE__ */ new WeakSet();
function isObject(value) {
	return typeof value === "object" && value !== null;
}
function isResolverClass(value) {
	if (typeof value !== "function") return false;
	const prototype = value.prototype;
	return typeof prototype === "object" && prototype !== null && "_initialize" in prototype && "_openPopup" in prototype;
}
function isEventManager(value) {
	return typeof value === "object" && value !== null && "onEvent" in value && typeof value.onEvent === "function";
}
function popupWindowOf(popup) {
	if (typeof popup !== "object" || popup === null || !("window" in popup)) return void 0;
	const { window } = popup;
	return typeof window === "object" && window !== null && "closed" in window ? window : void 0;
}
function stopPolling(attempt) {
	clearInterval(attempt.poll);
	attempt.poll = void 0;
}
function deliver(original, event) {
	const attempt = event.type === "signInViaPopup" && typeof event.eventId === "string" ? attemptsByEventId.get(event.eventId) : void 0;
	if (!attempt) return original(event);
	stopPolling(attempt);
	if (!attempt.abandoned || event.error) return original(event);
	if (shouldDiscard(attempt)) return true;
	attempt.abandoned = false;
	try {
		attempt.callbacks.onResumed?.();
	} catch {}
	return original(event);
}
function shouldDiscard(attempt) {
	try {
		return attempt.callbacks.discardLateResult?.() ?? false;
	} catch {
		return true;
	}
}
/** Ties the attempt to its latest popup, dropping any earlier one's watch. */
function watchWindow(attempt, eventId, popup) {
	stopPolling(attempt);
	if (attempt.eventId) attemptsByEventId.delete(attempt.eventId);
	attempt.eventId = eventId;
	attemptsByEventId.set(eventId, attempt);
	attempt.poll = setInterval(() => {
		if (popup.closed !== true) return;
		stopPolling(attempt);
		attempt.abandoned = true;
		attempt.callbacks.onAbandoned?.();
	}, CLOSED_POLL_MS);
}
function watchingResolver(Base) {
	return class WatchingPopupRedirectResolver extends Base {
		async _initialize(auth) {
			const manager = await super._initialize(auth);
			if (!isEventManager(manager)) return manager;
			if (!wrappedManagers.has(manager)) {
				const original = manager.onEvent.bind(manager);
				manager.onEvent = (event) => deliver(original, event);
				wrappedManagers.add(manager);
			}
			if (isObject(auth)) observedAuths.add(auth);
			return manager;
		}
		async _openPopup(auth, provider, authType, eventId) {
			const popup = await super._openPopup(auth, provider, authType, eventId);
			const attempt = isObject(provider) ? attemptsByProvider.get(provider) : void 0;
			const popupWindow = popupWindowOf(popup);
			const observed = isObject(auth) && observedAuths.has(auth);
			if (attempt && observed && eventId && popupWindow) watchWindow(attempt, eventId, popupWindow);
			return popup;
		}
	};
}
/**
* The resolver a watched identity's Auth is created with. One for the whole
* page, so Auth created again for the same app is handed the same resolver.
* Firebase's own when its resolver cannot be extended.
*/
var watchedPopupRedirectResolver = isResolverClass(browserPopupRedirectResolver) ? watchingResolver(browserPopupRedirectResolver) : browserPopupRedirectResolver;
/**
* Runs one popup sign-in for `provider`, the object passed to
* `signInWithPopup`, reporting through `callbacks` while it is pending.
*/
async function runWatchedPopup(provider, signIn, callbacks) {
	const attempt = {
		callbacks,
		abandoned: false
	};
	attemptsByProvider.set(provider, attempt);
	try {
		return await signIn();
	} finally {
		stopPolling(attempt);
		attemptsByProvider.delete(provider);
		if (attempt.eventId) attemptsByEventId.delete(attempt.eventId);
	}
}
//#endregion
//#region packages/account-core/src/firebase/index.ts
function googleProvider() {
	const provider = new GoogleAuthProvider();
	provider.addScope("email");
	provider.setCustomParameters({ prompt: "select_account" });
	return provider;
}
function githubProvider() {
	const provider = new GithubAuthProvider();
	provider.addScope("user:email");
	provider.setCustomParameters({ prompt: "select_account" });
	return provider;
}
/**
* An unknown email must look exactly like a sent reset, which is how Firebase
* itself answers with email enumeration protection on; a distinct failure
* here would be an account enumeration oracle.
*/
function resolveUnknownEmailAsSent(error) {
	if (isFirebaseAuthErrorLike(error) && error.code === "auth/user-not-found") return;
	throw error;
}
/** What `getAuth` hands `initializeAuth` in a browser; read only when needed. */
function getAuthPersistence() {
	return [
		indexedDBLocalPersistence,
		browserLocalPersistence,
		browserSessionPersistence
	];
}
/**
* A pre-existing app under this name must be the same Firebase project, or
* `Auth` binds to another project's session. Deliberately a "same project"
* check on the fields that pick a session, not the SDK's byte-identical
* compare: `appId` is Installations/Analytics, so omitting it from a partial
* same-project config still binds rather than failing boot.
*/
function assertSameProject(existing, requested, appName) {
	const mismatch = [
		"projectId",
		"apiKey",
		"authDomain"
	].filter((key) => existing[key] !== requested[key]).join(", ");
	if (mismatch) throw new Error(`Firebase app "${appName}" already exists for a different project (${mismatch})`);
}
/** What `initializeAuth` needs beyond `getAuth`'s defaults; none means `getAuth`. */
function authDependencies(persistence, watchPopupSignIn) {
	if (!persistence && !watchPopupSignIn) return void 0;
	return {
		persistence: persistence ?? getAuthPersistence(),
		popupRedirectResolver: watchPopupSignIn ? watchedPopupRedirectResolver : browserPopupRedirectResolver
	};
}
/**
* When only the popup watch asked for `initializeAuth`, an Auth that already
* exists for the app is reused as `getAuth` would, unwatched, rather than
* failing sign-in.
*/
function initializeOrReuse(app, dependencies, mayReuse) {
	try {
		return initializeAuth(app, dependencies);
	} catch (error) {
		if (mayReuse && isFirebaseAuthErrorLike(error) && error.code === "auth/already-initialized") return getAuth(app);
		throw error;
	}
}
/**
* Host persistence goes through `initializeAuth`, whether this entry creates
* the named app or another script already did: Firebase allows one Auth per
* app, so an Auth another module initialized with different dependencies
* fails with `auth/already-initialized` instead of silently winning. Unlike
* `getAuth`, `initializeAuth` wires no popup resolver of its own, and popup
* sign-in throws `auth/argument-error` without one.
*/
function authResolver(config) {
	if (config.auth) {
		const { auth } = config;
		return {
			resolve: () => auth,
			peek: () => auth
		};
	}
	const appName = config.appName ?? "comfy-account";
	let resolved;
	const resolve = () => {
		if (resolved) return resolved;
		const options = typeof config.options === "function" ? config.options() : config.options;
		const existing = getApps().find((app) => app.name === appName);
		if (existing) assertSameProject(existing.options, options, appName);
		const app = existing ?? initializeApp(options, appName);
		const dependencies = authDependencies(config.persistence, config.watchPopupSignIn);
		resolved = dependencies ? initializeOrReuse(app, dependencies, !config.persistence) : getAuth(app);
		return resolved;
	};
	return {
		resolve,
		peek: () => resolved
	};
}
function createFirebaseIdentity(config) {
	const { resolve: auth, peek } = authResolver(config);
	let signInsStarted = 0;
	function popupSignIn(createProvider, options) {
		const started = ++signInsStarted;
		const provider = createProvider();
		const signIn = () => signInWithPopup(auth(), provider);
		if (!config.watchPopupSignIn) return signIn();
		let userAtStart = null;
		Promise.resolve().then(() => auth().authStateReady()).then(() => {
			userAtStart = auth().currentUser?.uid;
		}).catch(() => {});
		return new Promise((resolve, reject) => {
			const firebaseCall = runWatchedPopup(provider, signIn, {
				onAbandoned: () => reject(new FirebaseError("auth/popup-closed-by-user", "The popup has been closed by the user before finalizing the operation.")),
				discardLateResult: () => !options?.onResumed || signInsStarted !== started || auth().currentUser?.uid !== userAtStart || options.keepLateResult?.() === false,
				onResumed: () => options?.onResumed?.(firebaseCall)
			});
			firebaseCall.then(resolve, reject);
		});
	}
	return {
		...brandIdentity({ onUserChanged: (callback) => onAuthStateChanged(auth(), callback) }),
		onTokenChanged: (callback) => onIdTokenChanged(auth(), callback),
		initialize: () => {
			auth();
		},
		currentUser: () => peek()?.currentUser ?? null,
		signInWithGoogle: (options) => popupSignIn(googleProvider, options),
		signInWithGitHub: (options) => popupSignIn(githubProvider, options),
		signInWithEmail: (email, password) => {
			signInsStarted += 1;
			return signInWithEmailAndPassword(auth(), email, password);
		},
		createUserWithEmail: (email, password) => {
			signInsStarted += 1;
			return createUserWithEmailAndPassword(auth(), email, password);
		},
		sendPasswordReset: (email) => sendPasswordResetEmail(auth(), email).catch(resolveUnknownEmailAsSent),
		updatePassword: (newPassword) => {
			const user = auth().currentUser;
			return user ? updatePassword(user, newPassword) : Promise.reject(/* @__PURE__ */ new Error("No signed-in user to update the password for"));
		},
		signOut: () => signOut(auth())
	};
}
//#endregion
//#region src/config/firebase.ts
var DEV_CONFIG = {
	apiKey: "AIzaSyDa_YMeyzV0SkVe92vBZ1tVikWBmOU5KVE",
	authDomain: "dreamboothy-dev.firebaseapp.com",
	databaseURL: "https://dreamboothy-dev-default-rtdb.firebaseio.com",
	projectId: "dreamboothy-dev",
	storageBucket: "dreamboothy-dev.appspot.com",
	messagingSenderId: "313257147182",
	appId: "1:313257147182:web:be38f6ebf74345fc7618bf",
	measurementId: "G-YEVSMYXSPY"
};
var BUILD_TIME_CONFIG = DEV_CONFIG;
/**
* Firebase config for the current backend: the server's firebase_config (cloud builds),
* else the bundled DEV_CONFIG when the server reports a dev-tier backend, else the build-time default.
*/
function getFirebaseConfig() {
	const runtimeConfig = remoteConfig.value.firebase_config;
	if (runtimeConfig) return runtimeConfig;
	if (remoteConfig.value.firebase_env === "dev") return DEV_CONFIG;
	return BUILD_TIME_CONFIG;
}
//#endregion
//#region src/platform/auth/firebaseIdentity.ts
var FirebaseBeforeRemoteConfigError = class extends Error {
	constructor() {
		super("Firebase resolved before remote config loaded: initialize() belongs after the startup/remote-config phase");
		this.name = "FirebaseBeforeRemoteConfigError";
	}
};
function loadedFirebaseConfig() {
	if (remoteConfigState.value === "unloaded") throw new FirebaseBeforeRemoteConfigError();
	return getFirebaseConfig();
}
/**
* `[DEFAULT]` keeps the session key persisted sign-ins and the e2e seed are
* stored under. Firebase reads an existing user from every listed persistence
* in order and migrates it into the first available one, so a session that
* vuefire's IndexedDB default persisted (the e2e seed too) is restored and
* settles in localStorage, where `setPersistence(auth, browserLocalPersistence)`
* used to move it.
*/
var firebaseIdentity = createFirebaseIdentity({
	options: loadedFirebaseConfig,
	appName: "[DEFAULT]",
	persistence: [
		browserLocalPersistence,
		indexedDBLocalPersistence,
		browserSessionPersistence
	],
	watchPopupSignIn: true
});
//#endregion
//#region src/platform/auth/session/webSessionUser.ts
var webSessionUser = shallowRef();
/**
* Gets a session override for any feature flag, requested via `?ff=name` to
* turn it on or `?ff=name:value` for a specific value, repeatable to override
* several flags at once. A nameless `?ff=` clears the session.
*
* The request is captured into `sessionStorage` on the first read, so it
* survives reloads and in-app navigation but dies when the tab closes. Capture
* happens before authentication resolves; the employee check is re-evaluated
* on every read instead, against the SDK's current user. That read carries no
* reactive dependency of its own, so a flag flips on the next read after the
* user is known, not the moment it is.
*
* Returns undefined (not null) as the "no override" sentinel, matching
* `getDevOverride`.
*/
function getSessionOverride(flagKey) {}
//#endregion
//#region src/lib/litegraph/src/types/widgets.ts
function isWidgetValue(value) {
	if (value == null) return true;
	if (typeof value === "string") return true;
	if (typeof value === "number") return true;
	if (typeof value === "boolean") return true;
	return typeof value === "object";
}
//#endregion
//#region src/types/linkId.ts
function toLinkId(value) {
	return value;
}
function parseLinkId(value) {
	const id = Number(value);
	return Number.isSafeInteger(id) && String(id) === value ? toLinkId(id) : void 0;
}
//#endregion
//#region src/types/rerouteId.ts
function toRerouteId(value) {
	return value;
}
//#endregion
//#region src/platform/workflow/validation/schemas/workflowSchema.ts
var zRendererType = enumType([
	"LG",
	"Vue",
	"Vue-corrected"
]);
var zNodeId = unionType([numberType().int(), stringType()]);
var zNodeInputName = stringType();
var zSlotIndex = unionType([numberType().int(), stringType().transform((val) => parseInt(val)).refine((val) => !isNaN(val), { message: "Invalid number" })]);
var zDataType = unionType([
	stringType(),
	arrayType(stringType()),
	numberType()
]);
var zVector2 = unionType([objectType({
	0: numberType(),
	1: numberType()
}).passthrough().transform((v) => [v[0], v[1]]), tupleType([numberType(), numberType()])]);
var zModelFile = objectType({
	name: stringType(),
	url: stringType().url(),
	hash: stringType().optional(),
	hash_type: stringType().optional(),
	directory: stringType()
});
/**
* A node's declared model entry. Only `name` is required - the shape a
* workflow must declare to pass validation is `zModelFile`, and a workflow
* that failed it still loads.
*/
var zDeclaredModelFile = objectType({
	name: stringType(),
	url: stringType().optional(),
	hash: stringType().optional(),
	hash_type: stringType().optional(),
	directory: stringType().optional()
});
var zGraphState = objectType({
	lastGroupId: numberType(),
	lastNodeId: numberType(),
	lastLinkId: numberType(),
	lastRerouteId: numberType()
}).passthrough();
var zComfyLink = tupleType([
	numberType(),
	zNodeId,
	zSlotIndex,
	zNodeId,
	zSlotIndex,
	zDataType
]);
/** Extension to 0.4 schema (links as arrays): parent reroute ID */
var zComfyLinkExtension = objectType({
	id: numberType(),
	parentId: numberType()
}).passthrough();
var zLinkPresentationFields = {
	hidden: booleanType().optional(),
	label: stringType().optional()
};
var zComfyLinkPresentation = objectType(zLinkPresentationFields).passthrough();
var zComfyLinkObject = objectType({
	id: numberType(),
	origin_id: zNodeId,
	origin_slot: zSlotIndex,
	target_id: zNodeId,
	target_slot: zSlotIndex,
	type: zDataType,
	parentId: numberType().optional(),
	...zLinkPresentationFields
}).passthrough();
var zReroute = objectType({
	id: numberType(),
	parentId: numberType().optional(),
	pos: zVector2,
	linkIds: arrayType(numberType()).nullish(),
	floating: objectType({ slotType: enumType(["input", "output"]) }).optional()
}).passthrough();
var zNodeOutput = objectType({
	name: stringType(),
	type: zDataType,
	links: arrayType(numberType()).nullable().optional(),
	slot_index: zSlotIndex.optional()
}).passthrough();
var zNodeInput = objectType({
	name: zNodeInputName,
	type: zDataType,
	link: numberType().nullable().optional(),
	slot_index: zSlotIndex.optional()
}).passthrough();
var zFlags = objectType({
	collapsed: booleanType().optional(),
	pinned: booleanType().optional(),
	allow_interaction: booleanType().optional(),
	horizontal: booleanType().optional(),
	skip_repeated_outputs: booleanType().optional()
}).passthrough();
var repoLikeIdPattern = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?$/;
var githubUsernamePattern = /^(?!-)(?!.*--)[a-zA-Z0-9-]+(?<!-)$/;
var gitHashPattern = /^[0-9a-f]{4,40}$/i;
var semverPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\da-z-]+(?:\.[\da-z-]+)*))?(?:\+([\da-z-]+(?:\.[\da-z-]+)*))?$/;
var zRepoLikeId = stringType().min(1).max(100).regex(repoLikeIdPattern, { message: "ID can only contain ASCII letters, digits, '_', '-', and '.'" }).refine((id) => !/^[_\-.]|[_\-.]$/.test(id), { message: "ID must not start or end with '_', '-', or '.'" });
var zCnrId = zRepoLikeId;
var zGithubRepoName = zRepoLikeId;
var zGithubUsername = stringType().min(1).max(39).regex(githubUsernamePattern, "Invalid GitHub username/org");
var zAuxId = stringType().regex(/^[^/]+\/[^/]+$/, "Invalid format. Must be 'github-user/repo-name'").transform((id) => id.split("/")).refine(([username, repo]) => zGithubUsername.safeParse(username).success && zGithubRepoName.safeParse(repo).success, "Invalid aux_id: Must be valid 'github-username/github-repo-name'").transform(([username, repo]) => `${username}/${repo}`);
var zGitHash = stringType().superRefine((val, ctx) => {
	if (!gitHashPattern.test(val)) ctx.addIssue({
		code: ZodIssueCode.custom,
		message: `Node pack version has invalid Git commit hash: "${val}"`
	});
});
var zSemVer = stringType().superRefine((val, ctx) => {
	if (!semverPattern.test(val)) ctx.addIssue({
		code: ZodIssueCode.custom,
		message: `Node pack version has invalid semantic version: "${val}"`
	});
});
var zVersion = unionType([stringType().transform((ver) => ver.replace(/^v/, "")).pipe(unionType([zSemVer, zGitHash])), literalType("unknown")]);
var zNodeProperty = unionType([
	stringType(),
	numberType(),
	booleanType(),
	nullType(),
	recordType(unknownType()),
	arrayType(unknownType())
]);
var zProperties = objectType({
	["Node name for S&R"]: stringType().optional(),
	cnr_id: zCnrId.optional(),
	aux_id: zAuxId.optional(),
	ver: zVersion.optional(),
	models: arrayType(zModelFile).optional()
}).catchall(zNodeProperty.optional());
var zWidgetValue = custom(isWidgetValue);
var zWidgetValues = unionType([arrayType(zWidgetValue), recordType(zWidgetValue)]);
var MAX_CLIPBOARD_WIDGET_VALUES = 1e4;
function hasSupportedClipboardWidgetValuesLength(values) {
	if (!values || Array.isArray(values)) return true;
	return typeof values.length !== "number" || values.length <= MAX_CLIPBOARD_WIDGET_VALUES;
}
function isArrayLikeLength(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
function normalizeClipboardWidgetValues(values) {
	if (!values || Array.isArray(values)) return values;
	const length = values.length;
	if (!isArrayLikeLength(length)) return [];
	const normalized = [];
	normalized.length = length;
	for (const [key, value] of Object.entries(values)) {
		const index = Number(key);
		if (Number.isInteger(index) && index >= 0 && index < length) normalized[index] = value;
	}
	return normalized;
}
function normalizeClipboardNodeWidgets(node) {
	const values = node.widgets_values;
	if (values && !Array.isArray(values) && typeof values.length !== "number") return {
		...node,
		widgets_values: void 0,
		widgets_values_named: { ...values }
	};
	return {
		...node,
		widgets_values: normalizeClipboardWidgetValues(values)
	};
}
var zComfyNode = objectType({
	id: zNodeId,
	type: stringType(),
	pos: zVector2,
	size: zVector2,
	flags: zFlags,
	order: numberType(),
	mode: numberType(),
	inputs: arrayType(zNodeInput).optional(),
	outputs: arrayType(zNodeOutput).optional(),
	properties: zProperties,
	widgets_values: zWidgetValues.optional(),
	color: stringType().optional(),
	bgcolor: stringType().optional()
}).passthrough();
var zSubgraphIO = zNodeInput.extend({
	/** Slot ID (internal; never changes once instantiated). */
	id: stringType().uuid(),
	/** The data type this slot uses. Unlike nodes, this does not support legacy numeric types. */
	type: stringType(),
	/** Links connected to this slot, or `undefined` if not connected. An output slot should only ever have one link. */
	linkIds: arrayType(numberType()).optional()
});
var zSubgraphInstance = objectType({
	id: zNodeId,
	type: stringType().uuid(),
	pos: zVector2,
	size: zVector2,
	flags: zFlags,
	order: numberType(),
	mode: numberType(),
	inputs: arrayType(zSubgraphIO).optional(),
	outputs: arrayType(zSubgraphIO).optional(),
	widgets_values: zWidgetValues.optional(),
	color: stringType().optional(),
	bgcolor: stringType().optional()
}).passthrough();
var zGroup = objectType({
	id: numberType().optional(),
	title: stringType(),
	bounding: tupleType([
		numberType(),
		numberType(),
		numberType(),
		numberType()
	]),
	color: stringType().optional(),
	font_size: numberType().optional(),
	locked: booleanType().optional()
}).passthrough();
var zDS = objectType({
	scale: numberType(),
	offset: zVector2
}).passthrough();
var zConfig = objectType({
	links_ontop: booleanType().optional(),
	align_to_grid: booleanType().optional()
}).passthrough();
var zExtra = objectType({
	ds: zDS.optional(),
	frontendVersion: stringType().optional(),
	linkExtensions: arrayType(zComfyLinkExtension).optional(),
	linkPresentation: recordType(stringType().refine((value) => parseLinkId(value) !== void 0, { message: "Expected a canonical integer link ID" }), zComfyLinkPresentation).optional(),
	reroutes: arrayType(zReroute).optional(),
	workflowRendererVersion: zRendererType.optional(),
	BlueprintDescription: stringType().optional(),
	BlueprintSearchAliases: arrayType(stringType()).optional(),
	linearMode: booleanType().optional(),
	linearData: objectType({
		inputs: arrayType(unionType([tupleType([
			zNodeId,
			stringType(),
			objectType({ height: numberType().optional() }).passthrough()
		]), tupleType([zNodeId, stringType()])])).optional(),
		outputs: arrayType(zNodeId).optional()
	}).optional()
}).passthrough();
var zGraphDefinitions = objectType({ subgraphs: lazyType(() => arrayType(zSubgraphDefinition)) });
var zBaseExportableGraph = objectType({
	/** Unique graph ID.  Automatically generated if not provided. */
	id: stringType().uuid().optional(),
	revision: numberType().optional(),
	config: zConfig.optional().nullable(),
	/** Details of the appearance and location of subgraphs shown in this graph. Similar to */
	subgraphs: arrayType(zSubgraphInstance).optional()
});
/** Schema version 0.4 */
var zComfyWorkflow = zBaseExportableGraph.extend({
	id: stringType().uuid().optional(),
	revision: numberType().optional(),
	last_node_id: zNodeId,
	last_link_id: numberType(),
	nodes: arrayType(zComfyNode),
	links: arrayType(zComfyLink),
	floatingLinks: arrayType(zComfyLinkObject).optional(),
	groups: arrayType(zGroup).optional(),
	config: zConfig.optional().nullable(),
	extra: zExtra.optional().nullable(),
	version: numberType(),
	models: arrayType(zModelFile).optional(),
	definitions: zGraphDefinitions.optional()
}).passthrough();
/** Schema version 1 */
var zComfyWorkflow1 = zBaseExportableGraph.extend({
	id: stringType().uuid().optional(),
	revision: numberType().optional(),
	version: literalType(1),
	config: zConfig.optional().nullable(),
	state: zGraphState,
	groups: arrayType(zGroup).optional(),
	nodes: arrayType(zComfyNode),
	links: arrayType(zComfyLinkObject).optional(),
	floatingLinks: arrayType(zComfyLinkObject).optional(),
	reroutes: arrayType(zReroute).optional(),
	extra: zExtra.optional().nullable(),
	models: arrayType(zModelFile).optional(),
	definitions: objectType({ subgraphs: lazyType(() => arrayType(zSubgraphDefinition)) }).optional()
}).passthrough();
var zExportedSubgraphIONode = objectType({
	id: zNodeId,
	bounding: tupleType([
		numberType(),
		numberType(),
		numberType(),
		numberType()
	]),
	pinned: booleanType().optional()
});
var zExposedWidget = objectType({
	id: stringType(),
	name: stringType()
});
/** A subgraph definition `worfklow.definitions.subgraphs` */
var zSubgraphDefinition = zComfyWorkflow1.extend({
	/** Unique graph ID.  Automatically generated if not provided. */
	id: stringType().uuid(),
	revision: numberType(),
	name: stringType(),
	/** Optional description shown as tooltip when hovering over the subgraph node. */
	description: stringType().optional(),
	category: stringType().optional(),
	essentials_category: stringType().optional(),
	inputNode: zExportedSubgraphIONode,
	outputNode: zExportedSubgraphIONode,
	/** Ordered list of inputs to the subgraph itself. Similar to a reroute, with the input side in the graph, and the output side in the subgraph. */
	inputs: arrayType(zSubgraphIO).optional(),
	/** Ordered list of outputs from the subgraph itself. Similar to a reroute, with the input side in the subgraph, and the output side in the graph. */
	outputs: arrayType(zSubgraphIO).optional(),
	/** A list of node widgets displayed in the parent graph, on the subgraph object. */
	widgets: arrayType(zExposedWidget).optional(),
	definitions: objectType({ subgraphs: lazyType(() => zSubgraphDefinition.array()) }).optional()
}).passthrough();
var zClipboardNode = zComfyNode.refine((node) => hasSupportedClipboardWidgetValuesLength(node.widgets_values), {
	path: ["widgets_values"],
	message: "Clipboard widget values length is too large"
}).transform(normalizeClipboardNodeWidgets);
var zClipboardSubgraphInstance = zSubgraphInstance.refine((node) => hasSupportedClipboardWidgetValuesLength(node.widgets_values), {
	path: ["widgets_values"],
	message: "Clipboard widget values length is too large"
}).transform(normalizeClipboardNodeWidgets);
var zClipboardGroup = zGroup.transform((group) => ({
	...group,
	id: group.id ?? -1
}));
var zClipboardReroute = zReroute.transform((reroute) => ({
	...reroute,
	linkIds: reroute.linkIds ?? []
}));
var zClipboardSubgraphDefinition = zSubgraphDefinition.extend({
	groups: arrayType(zClipboardGroup).optional(),
	nodes: arrayType(zClipboardNode),
	reroutes: arrayType(zClipboardReroute).optional(),
	subgraphs: arrayType(zClipboardSubgraphInstance).optional(),
	definitions: objectType({ subgraphs: lazyType(() => arrayType(zClipboardSubgraphDefinition)) }).optional()
}).transform(({ config, extra, ...subgraph }) => {
	const normalizedExtra = extra ? {
		...extra,
		reroutes: extra.reroutes?.map((reroute) => ({
			...reroute,
			linkIds: reroute.linkIds ?? []
		})),
		linkExtensions: extra.linkExtensions?.map((link) => ({
			...link,
			id: toLinkId(link.id),
			parentId: toRerouteId(link.parentId)
		}))
	} : void 0;
	return {
		...subgraph,
		config: config ?? void 0,
		extra: normalizedExtra
	};
});
var zClipboardItems = objectType({
	nodes: arrayType(zClipboardNode).optional(),
	groups: arrayType(zClipboardGroup).optional(),
	reroutes: arrayType(zClipboardReroute).optional(),
	links: arrayType(zComfyLinkObject).optional(),
	subgraphs: arrayType(zClipboardSubgraphDefinition).optional()
}).refine((items) => items.nodes !== void 0 || items.groups !== void 0 || items.reroutes !== void 0 || items.links !== void 0 || items.subgraphs !== void 0);
/**
* The minimum a node must carry for `LGraph.configure` to instantiate it:
* it calls `LiteGraph.createNode(type)` and assigns `id`.
*/
var zLegacyLoadableNode = objectType({
	id: zNodeId,
	type: stringType()
}).passthrough();
var zLegacyLoadableWorkflow = objectType({
	version: numberType(),
	nodes: arrayType(zLegacyLoadableNode),
	links: arrayType(unknownType()).optional(),
	last_node_id: zNodeId.optional(),
	last_link_id: numberType().optional()
}).passthrough();
var zWorkflowVersion = objectType({ version: numberType() });
async function validateComfyWorkflow(data, onError = console.warn) {
	const versionResult = zWorkflowVersion.safeParse(data);
	let result;
	if (!versionResult.success) {
		onError(`Workflow does not contain a valid version.  Zod error:\n${fromZodError(versionResult.error)}`);
		return null;
	} else if (versionResult.data.version === 1) result = await zComfyWorkflow1.safeParseAsync(data);
	else result = await zComfyWorkflow.safeParseAsync(data);
	if (result.success) return result.data;
	onError(`Invalid workflow against zod schema:\n${fromZodError(result.error)}`);
	return null;
}
/**
* API format workflow for direct API usage.
*/
var zNodeInputValue = unionType([anyType(), tupleType([zNodeId, zSlotIndex])]);
var zNodePackMetadata = zProperties.pick({
	cnr_id: true,
	aux_id: true,
	ver: true
}).strip();
var zNodeData = objectType({
	inputs: recordType(zNodeInputName, zNodeInputValue),
	class_type: stringType(),
	_meta: zNodePackMetadata.extend({ title: stringType() }).optional()
});
recordType(zNodeId, zNodeData);
//#endregion
//#region src/schemas/resultItemTypeSchema.ts
var resultItemType = enumType([
	"input",
	"output",
	"temp"
]);
//#endregion
//#region src/platform/remote/comfyui/execution/types.ts
var zResultItem = objectType({
	filename: stringType().optional(),
	subfolder: stringType().optional(),
	type: resultItemType.optional(),
	display_name: stringType().optional(),
	id: stringType().optional()
});
var zOutputs = objectType({
	audio: arrayType(zResultItem).optional(),
	images: arrayType(zResultItem).optional(),
	video: arrayType(zResultItem).optional(),
	animated: arrayType(booleanType()).optional(),
	text: unionType([stringType(), arrayType(stringType())]).optional()
}).passthrough();
var zTaskOutput = recordType(zNodeId, zOutputs);
//#endregion
//#region src/platform/remote/comfyui/jobs/jobTypes.ts
/**
* @fileoverview Jobs API types - Backend job API format
* @module platform/remote/comfyui/jobs/jobTypes
*
* These types represent the jobs API format returned by the backend.
* Jobs API provides a memory-optimized alternative to history API.
*/
var zJobStatus = enumType([
	"pending",
	"in_progress",
	"completed",
	"failed",
	"cancelled"
]);
var zPreviewOutput = objectType({
	filename: stringType().optional(),
	subfolder: stringType().optional(),
	type: resultItemType.optional(),
	nodeId: stringType(),
	mediaType: stringType(),
	content: stringType().optional(),
	display_name: stringType().optional()
}).passthrough();
/**
* Execution error from Jobs API.
* Similar to ExecutionErrorWsMessage but with optional prompt_id/timestamp/executed
* since these may not be present in stored errors or infrastructure-generated errors.
*/
var zExecutionError = objectType({
	prompt_id: stringType().optional(),
	timestamp: numberType().optional(),
	node_id: stringType(),
	node_type: stringType(),
	executed: arrayType(stringType()).optional(),
	exception_message: stringType(),
	exception_type: stringType(),
	traceback: arrayType(stringType()),
	current_inputs: unknownType(),
	current_outputs: unknownType()
}).passthrough();
/**
* Raw job from API - uses passthrough to allow extra fields
*/
var zRawJobListItem = objectType({
	id: stringType(),
	status: zJobStatus,
	create_time: numberType(),
	execution_start_time: numberType().nullable().optional(),
	execution_end_time: numberType().nullable().optional(),
	preview_output: zPreviewOutput.nullable().optional(),
	outputs_count: zJobEntry.shape.outputs_count.nullable(),
	previewable_outputs_count: zJobEntry.shape.previewable_outputs_count.nullable(),
	execution_error: zExecutionError.nullable().optional(),
	workflow_id: stringType().nullable().optional(),
	priority: numberType().optional()
}).passthrough();
/**
* Job detail - returned by GET /api/jobs/{job_id} (detail endpoint)
* Includes full workflow and outputs for re-execution and downloads
*/
var zJobDetail = zRawJobListItem.extend({
	workflow: unknownType().optional(),
	outputs: zTaskOutput.optional(),
	update_time: numberType().optional(),
	execution_status: unknownType().optional(),
	execution_meta: unknownType().optional()
}).passthrough();
var zPaginationInfo = objectType({
	offset: numberType(),
	limit: numberType(),
	total: numberType(),
	has_more: booleanType()
});
var zJobsListResponse = objectType({
	jobs: arrayType(zRawJobListItem),
	pagination: zPaginationInfo
});
/**
* A single output asset produced by a job, enriched with per-output node
* context (`node_id`, `output_key`, `output_index`) correlated from the job's
* execution outputs by content hash. Node-context fields are null when the
* asset cannot be matched to an output entry.
* Returned by GET /api/jobs/{job_id}/assets.
*/
var zJobOutputAsset = objectType({
	id: stringType(),
	name: stringType(),
	hash: stringType().nullable().optional(),
	preview_url: stringType().nullable().optional(),
	mime_type: stringType().nullable().optional(),
	size: numberType().nullable().optional(),
	node_id: stringType().nullable().optional(),
	output_key: stringType().nullable().optional(),
	output_index: numberType().nullable().optional(),
	created_at: stringType().nullable().optional()
}).passthrough();
/**
* Paginated list of a single job's output assets. The envelope is lenient
* where `zJobsListResponse` is strict: the cloud serialiser drops null fields
* (`exclude_none=True`) and this endpoint's pagination convention is
* unconfirmed, so a missing bookkeeping field must degrade to "no more pages"
* rather than reject the payload and silently disable enrichment.
*/
var zJobAssetsResponse = objectType({
	job_id: stringType().optional(),
	assets: arrayType(zJobOutputAsset),
	pagination: objectType({
		offset: numberType().nullable().optional(),
		limit: numberType().nullable().optional(),
		total: numberType().nullable().optional(),
		has_more: booleanType().nullable().optional()
	}).optional()
});
/** Schema for workflow container structure in job detail responses */
var zWorkflowContainer = objectType({
	prompt: unknownType(),
	extra_data: objectType({ extra_pnginfo: objectType({ workflow: unknownType() }).nullish() }).nullish()
});
//#endregion
//#region src/platform/remote/comfyui/jobs/fetchJobs.ts
var JobsApiError = class extends Error {};
/**
* Fetches raw jobs from /jobs endpoint
* @internal
*/
async function fetchJobsRaw(fetchApi, statuses, maxItems = 200, offset = 0, options) {
	const url = `/jobs?status=${statuses.join(",")}&limit=${maxItems}&offset=${offset}`;
	try {
		const res = await fetchApi(url);
		if (!res.ok) throw new JobsApiError(`Failed to fetch jobs: ${res.status}`);
		const data = zJobsListResponse.parse(await res.json());
		return {
			jobs: data.jobs,
			total: data.pagination.total,
			offset: data.pagination.offset,
			limit: data.pagination.limit,
			hasMore: data.pagination.has_more
		};
	} catch (error) {
		if (options?.throwOnError) throw error;
		console.error("[Jobs API] Error fetching jobs:", error);
		return {
			jobs: [],
			total: 0,
			offset,
			limit: maxItems,
			hasMore: false
		};
	}
}
var QUEUE_PRIORITY_BASE = 1e6;
/**
* Assigns synthetic priority to jobs.
* Only assigns if job doesn't already have a server-provided priority.
*/
function assignPriority(jobs, basePriority) {
	return jobs.map((job, index) => ({
		...job,
		priority: job.priority ?? basePriority - index
	}));
}
/**
* Fetches history (terminal state jobs: completed, failed, cancelled)
* Assigns synthetic priority starting from total (lower than queue jobs).
*/
async function fetchHistory(fetchApi, maxItems = 200, offset = 0) {
	const { jobs } = await fetchHistoryPage(fetchApi, maxItems, offset);
	return jobs;
}
/**
* Fetches one page of history with server-provided pagination metadata.
*/
async function fetchHistoryPage(fetchApi, maxItems = 200, offset = 0) {
	const result = await fetchJobsRaw(fetchApi, [
		"completed",
		"failed",
		"cancelled"
	], maxItems, offset);
	return {
		jobs: assignPriority(result.jobs, result.total - result.offset),
		total: result.total,
		offset: result.offset,
		limit: result.limit,
		hasMore: result.hasMore
	};
}
/**
* Fetches queue (in_progress + pending jobs)
* Pending jobs get highest priority, then running jobs.
*/
async function fetchQueue(fetchApi, options) {
	const { jobs } = await fetchJobsRaw(fetchApi, ["in_progress", "pending"], 200, 0, options);
	const running = jobs.filter((j) => j.status === "in_progress");
	const pending = jobs.filter((j) => j.status === "pending");
	return {
		Running: assignPriority(running, QUEUE_PRIORITY_BASE + running.length),
		Pending: assignPriority(pending, QUEUE_PRIORITY_BASE + running.length + pending.length)
	};
}
/**
* Fetches full job details from /jobs/{job_id}
*/
async function fetchJobDetail(fetchApi, jobId) {
	try {
		const res = await fetchApi(`/jobs/${encodeURIComponent(jobId)}`);
		if (!res.ok) {
			console.warn(`Job not found for job ${jobId}`);
			return;
		}
		return zJobDetail.parse(await res.json());
	} catch (error) {
		console.error(`Failed to fetch job detail for job ${jobId}:`, error);
		return;
	}
}
var JOB_ASSETS_PAGE_SIZE = 500;
var JOB_ASSETS_MAX_PAGES = 20;
/**
* Fetches all output assets for a job from GET /api/jobs/{job_id}/assets,
* paginating internally. Each asset carries a real asset id plus per-output
* node context (node_id, output_key, output_index) resolved server-side by
* content hash. Degrades to whatever was accumulated on any failure (e.g. the
* endpoint is unavailable on non-cloud distributions) so callers can still
* render; `complete` is false whenever pages are known to be missing, so a
* truncated list is distinguishable from a full one and callers can decline to
* cache it.
*/
async function fetchJobAssets(fetchApi, jobId) {
	const assets = [];
	let offset = 0;
	try {
		for (let page = 0; page < JOB_ASSETS_MAX_PAGES; page++) {
			const res = await fetchApi(`/jobs/${encodeURIComponent(jobId)}/assets?limit=${JOB_ASSETS_PAGE_SIZE}&offset=${offset}`);
			if (!res.ok) {
				console.warn(`[Jobs API] Failed to fetch assets for job ${jobId}: ${res.status}`);
				return {
					assets,
					complete: false
				};
			}
			const data = zJobAssetsResponse.parse(await res.json());
			assets.push(...data.assets);
			if (!(data.pagination?.has_more ?? false)) return {
				assets,
				complete: true
			};
			if (data.assets.length === 0) {
				console.warn(`[Jobs API] Job ${jobId} assets page reported has_more with an empty page; stopping pagination`);
				return {
					assets,
					complete: false
				};
			}
			offset += data.assets.length;
		}
	} catch (error) {
		console.error(`Failed to fetch assets for job ${jobId}:`, error);
		return {
			assets,
			complete: false
		};
	}
	console.warn(`[Jobs API] Job ${jobId} assets pagination hit the ${JOB_ASSETS_MAX_PAGES}-page cap; returning a truncated list`);
	return {
		assets,
		complete: false
	};
}
/**
* Extracts and validates workflow from job detail response.
* The workflow is nested at: workflow.extra_data.extra_pnginfo.workflow
*
* Uses Zod validation via validateComfyWorkflow to ensure the workflow
* conforms to the expected schema. Logs validation failures for debugging
* but still returns undefined to allow graceful degradation.
*/
async function extractWorkflow(job) {
	const parsed = zWorkflowContainer.safeParse(job?.workflow);
	if (!parsed.success) return void 0;
	const rawWorkflow = parsed.data.extra_data?.extra_pnginfo?.workflow;
	if (!rawWorkflow) return void 0;
	return await validateComfyWorkflow(rawWorkflow, (error) => {
		console.warn("[extractWorkflow] Workflow validation failed:", error);
	}) ?? void 0;
}
/**
* Extracts the API-format graph a job stores at: workflow.prompt
*
* Jobs submitted through the API embed no editor workflow, leaving the
* API-format prompt as the only graph they store. Returns undefined whenever
* an embedded workflow exists so those submissions are always used as-is,
* never re-derived. The prompt itself is returned unvalidated — callers gate
* it with `app.isApiJson` before loading it.
*/
function extractApiPrompt(job) {
	const parsed = zWorkflowContainer.safeParse(job?.workflow);
	if (!parsed.success) return void 0;
	const embeddedWorkflow = parsed.data.extra_data?.extra_pnginfo?.workflow;
	if (embeddedWorkflow !== void 0 && embeddedWorkflow !== null) return;
	return parsed.data.prompt;
}
//#endregion
//#region src/scripts/api.ts
var SERVER_FEATURE_FLAGS_TIMEOUT_MS = 5e3;
var FETCH_RESPONSE_HEADERS_TIMEOUT_MS = 6e4;
var FETCH_ROUTE_GROUPS = /* @__PURE__ */ new Set([
	"assets",
	"embeddings",
	"experiment",
	"extensions",
	"features",
	"files",
	"folder_paths",
	"free",
	"global_subgraphs",
	"history",
	"hub",
	"internal",
	"interrupt",
	"jobs",
	"logs",
	"models",
	"node_replacements",
	"object_info",
	"prompt",
	"providers",
	"queue",
	"secrets",
	"settings",
	"system_stats",
	"upload",
	"user",
	"userdata",
	"users",
	"video_metadata",
	"view",
	"view_metadata",
	"workflow_templates",
	"workflows",
	"workspace"
]);
function getFetchRouteTemplate(route) {
	const segments = (route.split(/[?#]/)[0] ?? "").split("/").filter(Boolean);
	const [routeGroup, ...resources] = segments[0] === "api" ? segments.slice(1) : segments;
	if (!routeGroup || !FETCH_ROUTE_GROUPS.has(routeGroup)) return "/other";
	return `/${routeGroup}${resources.length ? "/:resource" : ""}`;
}
var UnauthorizedError = class extends Error {};
function addHeaderEntry(headers, key, value) {
	if (Array.isArray(headers)) headers.push([key, value]);
	else if (headers instanceof Headers) headers.set(key, value);
	else headers[key] = value;
}
/**
* Fire-and-forget: a telemetry chunk-load failure must never prevent the
* token-less WebSocket connect fallback from proceeding.
*/
async function trackWsTokenUnavailable() {
	try {
		if (!await shouldRemintCloudRequest()) return;
		const { useTelemetry } = await __vitePreload(async () => {
			const { useTelemetry } = await import("./telemetry-_gZuOwgM.js");
			return { useTelemetry };
		}, __vite__mapDeps([62,11,2]), import.meta.url);
		useTelemetry()?.trackUnifiedAuthRetry({
			transport: "ws",
			outcome: "failed",
			failure_reason: "token_unavailable"
		});
	} catch (err) {
		console.warn("Failed to report WebSocket token unavailability:", err);
	}
}
var PromptExecutionError = class extends Error {
	response;
	status;
	constructor(response, status) {
		super("Prompt execution failed");
		this.response = response;
		this.status = status;
	}
	toString() {
		let message = "";
		const error = this.response.error;
		if (typeof error === "string") message += error;
		else if (typeof error === "object" && error !== null) {
			const errorMessage = "message" in error ? error.message : void 0;
			const errorDetails = "details" in error ? error.details : void 0;
			if (typeof errorMessage === "string") {
				message += errorMessage;
				if (typeof errorDetails === "string") message += ": " + errorDetails;
			}
		}
		if (!message && typeof this.response.message === "string") message += this.response.message;
		for (const [_, nodeError] of Object.entries(this.response.node_errors ?? [])) {
			message += "\n" + nodeError.class_type + ":";
			for (const errorReason of nodeError.errors) {
				message += "\n    - " + errorReason.message;
				if (errorReason.details) message += ": " + errorReason.details;
			}
		}
		return message;
	}
};
// Android saved workflows use the current frontend’s scoped store.
const sharedWorkflowPath = (path) => typeof path === "string" && path.startsWith("workflows/");
const sharedWorkflowBridge = () => window.ComfierApp?.sharedWorkflowRequest;
function notifyHostWorkflow(client,file,response){
    if(!sharedWorkflowBridge() && sharedWorkflowPath(file) && !file.includes("/.") && response.ok)
        client.fetchApi("/comfierui/host-workflows",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({notify:true})}).catch(()=>{});
    return response;
}
function sharedWorkflowCall(request) {
    const result = JSON.parse(window.ComfierApp.sharedWorkflowRequest(JSON.stringify(request)));
    if (typeof result.status !== "number") throw Error("Invalid shared workflow response");
    if(result.status>=200&&result.status<300&&["move","write","delete"].includes(request.action)&&!request.path.includes("/."))
        window.dispatchEvent(new Event("comfier-workflow-edited"));
    return result;
}
function sharedWorkflowResponse(result) {
    return new Response(result.status === 204 ? null : typeof result.body === "string" ? result.body : JSON.stringify(result.body), {
        status: result.status, headers: { "Content-Type": "application/json; charset=utf-8" }
    });
}
let workflowMigration, workflowScanned = false;
async function migrateBackendWorkflows(api, refresh = false) {
    if(window.ComfierApp?.getWorkspaceMode?.()==="hosted"){
        const link=sharedWorkflowCall({action:"hostSyncStatus"});
        if(link.status===200 && link.body){
            if(refresh)await window.__comfierDownloads?.refreshWorkflowLink?.();
            return;
        }
    }
    if (workflowMigration) return workflowMigration;
    if (!refresh && workflowScanned) return;
    const mode = window.ComfierApp.getWorkspaceMode?.() || "hosted";
    const scope = mode + ":" + location.origin;
    workflowMigration = (async () => {
        const response = await api.fetchApi("/userdata?dir=workflows&recurse=true&split=false&full_info=true");
        if (response.status === 404) return;
        if (!response.ok) throw Error("Workflow listing failed " + response.status);
        const files = await response.json();
        if (!Array.isArray(files)) throw Error("Invalid workflow list");
        const known = sharedWorkflowCall({action:"importedPaths",scope});
        const seen = new Set(known.status === 200 ? known.body : []);
        const paths = files.map(f => typeof f === "string" ? f : f?.path)
            .filter(p => typeof p === "string" && /[.]json$/i.test(p))
            .map(p => "workflows/" + p.replace(/^workflows\//,""))
            .sort((a,b)=>Number(a.endsWith("/.index.json"))-Number(b.endsWith("/.index.json")));
        for (const path of new Set(paths)) {
            if (seen.has(path) || path.split("/").some(v=>!v || v==="." || v==="..")) continue;
            try {
                const data = await api.fetchApi("/userdata/"+encodeURIComponent(path));
                if (!data.ok) throw Error("Workflow read failed " + data.status);
                const content = await data.text();
                JSON.parse(content);
                if ((window.ComfierApp.getWorkspaceMode?.() || "hosted") !== mode) return;
                const result = sharedWorkflowCall({action:"import",scope,path,content,
                    label:mode==="local-lab"?"Local Lab":mode==="cloud"?"Cloud":"Hosted"});
                if (result.status !== 200) throw Error(String(result.body));
            } catch(error) { console.warn("Workflow import skipped",error); }
        }
        workflowScanned = true;
    })().catch(error=>console.warn("Workflow refresh failed",error)).finally(()=>{ workflowMigration=undefined; });
    return workflowMigration;
}
var ComfyApi = class extends EventTarget {
	_registered = /* @__PURE__ */ new Set();
	/**
	* Maps an original event listener to its error-guarded wrapper, so that
	* {@link removeEventListener} can match the wrapper installed by
	* {@link addEventListener}. Keyed weakly so wrappers are GC'd with listeners.
	*/
	_listenerWrappers = /* @__PURE__ */ new WeakMap();
	api_host;
	api_base;
	/**
	* The client id from the initial session storage.
	*/
	initialClientId;
	/**
	* The current client id from websocket status updates.
	*/
	clientId;
	/**
	* The current user id.
	*/
	user;
	socket = null;
	/**
	* Monotonic id bumped by every createSocket() attempt. Because createSocket()
	* holds `this.socket === null` across its async token fetch, two attempts can
	* overlap (an identity reset racing the close-handler's reconnect, or two
	* resets in quick succession). Each attempt captures its generation and, once
	* its awaits settle, only proceeds if it is still the latest — so the newest
	* identity always wins and superseded attempts never open a leaked socket.
	*/
	socketGeneration = 0;
	/**
	* Cache Firebase auth store composable function.
	*/
	authStoreComposable;
	reportedUnknownMessageTypes = /* @__PURE__ */ new Set();
	/**
	* Get feature flags supported by this frontend client.
	* Returns a copy to prevent external modification.
	*/
	getClientFeatureFlags() {
		return { ...clientFeatureFlags_default };
	}
	/**
	* Feature flags received from the backend server.
	*/
	serverFeatureFlags = ref({});
	/**
	* Whether feature-flag negotiation for the current socket has settled: the
	* server delivered a map, or delivery was abandoned (5s timeout, or the
	* socket closed first). Not monotonic: each replacement socket resets it to
	* false, so it can flip repeatedly while a connection is reconnecting. True
	* does not imply the map is non-empty, and after {@link resetSocket}
	* {@link serverFeatureFlags} still holds the previous identity's map until
	* the next `feature_flags` message replaces it.
	*/
	serverFeatureFlagsSettled = ref(false);
	/**
	* The auth token for the comfy org account if the user is logged in.
	* This is only used for {@link queuePrompt} now. It is not directly
	* passed as parameter to the function because some custom nodes are hijacking
	* {@link queuePrompt} improperly, which causes extra parameters to be lost
	* in the function call chain.
	*
	* Ref: https://cs.comfy.org/search?q=context:global+%22api.queuePrompt+%3D%22&patternType=keyword&sm=0
	*
	* TODO: Move this field to parameter of {@link queuePrompt} once all
	* custom nodes are patched.
	*/
	authToken;
	/**
	* The API key for the comfy org account if the user logged in via API key.
	*/
	apiKey;
	constructor() {
		super();
		this.user = "";
		this.api_host = location.host;
		this.api_base = location.pathname.split("/").slice(0, -1).join("/");
		this.initialClientId = sessionStorage.getItem("clientId");
	}
	internalURL(route) {
		return this.api_base + "/internal" + route;
	}
	apiURL(route) {
        const bundled=packagedUrl38(route); if(bundled)return bundled;
		const requests = webSessionRequests();
		return mediaRoute(this.unscopedApiURL(requests ? scopeMediaRoute(route, requests.workspaceId()) : route));
	}
	/** For requests whose headers already name the workspace. */
	unscopedApiURL(route) {
		if (route.startsWith("/api")) return this.api_base + route;
		return this.api_base + "/api" + route;
	}
	fileURL(route) {
		if (location.pathname.startsWith("/__comfier_cloud__/") && route.startsWith("/templates/")) return route;
		return this.api_base + route;
	}
	/**
	* Gets the Firebase auth store instance using cached composable function.
	* Caches the composable function on first call, then reuses it.
	* Returns null for non-cloud distributions.
	* @returns The Firebase auth store instance, or null if not in cloud
	*/
	async getAuthStore() {}
	async getWebSessionSend() {
		const requests = webSessionRequests();
		if (!requests) return void 0;
		const scope = await requests.scope();
		return scope && ((url, init) => requests.send(url, init, scope));
	}
	/** Sends a same-origin request on the web session; undefined when this tab is not on it. */
	async fetchOnWebSession(url, init) {
		return (await this.getWebSessionSend())?.(url, init);
	}
	/**
	* Adds today's token header, reporting the scheme that was actually used and
	* whether a 401 may be re-minted.
	*
	* The scheme is returned rather than assumed by the caller because this helper
	* is the only place that knows whether a header was obtained: it reports
	* `authHeader !== null` through `onAuthHeader` and attaches nothing when auth
	* is unavailable. A caller that announced `cloud-auth-header` on entry to this
	* path would misreport exactly the unauthenticated case PM-1802 is about.
	*/
	async addCloudAuthHeader(headers, onAuthHeader) {
		const getAuthHeaderIfAvailable = async () => {
			try {
				const authStore = await this.getAuthStore();
				return authStore ? await authStore.getAuthHeader() : null;
			} catch (error) {
				console.warn("Failed to get auth header:", error);
				return null;
			}
		};
		const authHeader = await getAuthHeaderIfAvailable();
		onAuthHeader?.(authHeader !== null);
		if (!authHeader) return {
			scheme: "none",
			credential: "none",
			unifiedRetryOn401: false
		};
		for (const [key, value] of Object.entries(authHeader)) addHeaderEntry(headers, key, value);
		return {
			scheme: "cloud-auth-header",
			credential: authCredentialOf(authHeader),
			unifiedRetryOn401: await shouldRemintCloudRequest()
		};
	}
	/**
	* Waits for Firebase auth to be initialized before proceeding.
	* Includes 10-second timeout to prevent infinite hanging.
	*/
	async waitForAuthInitialization() {}
	async fetchApi(route, options) {
		const { timeoutMs = FETCH_RESPONSE_HEADERS_TIMEOUT_MS, onAuthHeader, onAuthScheme, onAuthCredential, ...requestOptions } = options ?? {};
		const headers = requestOptions.headers ?? {};
		let unifiedRetryOn401 = false;
		onAuthHeader?.(false);
		onAuthScheme?.("none");
		notifyAuthCredential(onAuthCredential, "none");
		addHeaderEntry(headers, "Comfy-User", this.user);
		const timeout = timeoutMs === null ? null : {
			controller: new AbortController(),
			duration: timeoutMs
		};
		const timeoutId = timeout ? setTimeout(() => {
			const method = (requestOptions.method ?? "GET").toUpperCase();
			const routeTemplate = getFetchRouteTemplate(route);
			addBreadcrumb({
				category: "fetch",
				message: `Timeout on ${method} ${routeTemplate}`,
				level: "warning",
				data: { timeout_ms: timeout.duration }
			});
			useTelemetry()?.trackFetchTimeout({
				route: routeTemplate,
				method,
				timeout_ms: timeout.duration
			});
			timeout.controller.abort(new DOMException("Fetch timeout", "TimeoutError"));
		}, timeout.duration) : void 0;
		const signal = requestOptions.signal && timeout ? AbortSignal.any([requestOptions.signal, timeout.controller.signal]) : requestOptions.signal ?? timeout?.controller.signal;
		let retryTimeoutId;
		const retrySignalLifecycle = timeout ? {
			clearInitialTimeout: () => {
				if (timeoutId !== void 0) clearTimeout(timeoutId);
			},
			createSignal: () => {
				const retryController = new AbortController();
				retryTimeoutId = setTimeout(() => {
					const method = (requestOptions.method ?? "GET").toUpperCase();
					const routeTemplate = getFetchRouteTemplate(route);
					addBreadcrumb({
						category: "fetch",
						message: `Timeout on ${method} ${routeTemplate}`,
						level: "warning",
						data: { timeout_ms: timeout.duration }
					});
					useTelemetry()?.trackFetchTimeout({
						route: routeTemplate,
						method,
						timeout_ms: timeout.duration
					});
					retryController.abort(new DOMException("Fetch timeout", "TimeoutError"));
				}, timeout.duration);
				return requestOptions.signal ? AbortSignal.any([requestOptions.signal, retryController.signal]) : retryController.signal;
			}
		} : void 0;
		const init = {
			cache: "no-cache",
			...requestOptions,
			headers,
			signal
		};
		return fetchWithUnifiedRemint(this.apiURL(route), init, unifiedRetryOn401, retrySignalLifecycle).finally(() => {
			if (timeoutId !== void 0) clearTimeout(timeoutId);
			if (retryTimeoutId !== void 0) clearTimeout(retryTimeoutId);
		});
	}
	/**
	* Wraps an event listener so an exception thrown by it — most often from a
	* third-party custom node — is caught and logged instead of surfacing as an
	* unhandled error in global telemetry (which RUM captures as a high-volume,
	* non-actionable error). Native EventTarget already isolates listeners from
	* one another; this only changes where the error goes.
	*
	* The same original listener always maps to the same wrapper, so
	* {@link removeEventListener} still matches. Logged at `warn` level on
	* purpose: RUM collects `console.error` by default, which would re-introduce
	* the noise this guard removes.
	*/
	wrapListener(callback) {
		if (!callback) return callback;
		let wrapped = this._listenerWrappers.get(callback);
		if (!wrapped) {
			const logError = (event, error) => console.warn(`[ComfyApi] Uncaught error in "${event.type}" event listener:`, error);
			wrapped = function(event) {
				try {
					const result = typeof callback === "function" ? callback.call(this, event) : callback.handleEvent(event);
					if (result != null && typeof result.then === "function") Promise.resolve(result).catch((error) => logError(event, error));
				} catch (error) {
					logError(event, error);
				}
			};
			this._listenerWrappers.set(callback, wrapped);
		}
		return wrapped;
	}
	/**
	* Looks up the guarded wrapper for a listener without creating one — used on
	* the remove path so a never-registered callback does not leave a stray
	* WeakMap entry. Falls back to the original callback (a harmless no-op).
	*/
	getWrappedListener(callback) {
		if (!callback) return callback;
		return this._listenerWrappers.get(callback) ?? callback;
	}
	addEventListener(type, callback, options) {
		super.addEventListener(type, this.wrapListener(callback), options);
		this._registered.add(type);
	}
	removeEventListener(type, callback, options) {
		super.removeEventListener(type, this.getWrappedListener(callback), options);
	}
	addCustomEventListener(type, callback, options) {
		super.addEventListener(type, this.wrapListener(callback), options);
		this._registered.add(type);
	}
	removeCustomEventListener(type, callback, options) {
		super.removeEventListener(type, this.getWrappedListener(callback), options);
	}
	dispatchCustomEvent(type, detail) {
		const event = detail === void 0 ? new CustomEvent(type) : new CustomEvent(type, { detail });
		return super.dispatchEvent(event);
	}
	/** @deprecated Use {@link dispatchCustomEvent}. */
	dispatchEvent(event) {
		return super.dispatchEvent(event);
	}
	/**
	* Poll status  for colab and other things that don't support websockets.
	*/
	_pollQueue() {
		setInterval(async () => {
			try {
				const status = await (await this.fetchApi("/prompt")).json();
				this.dispatchCustomEvent("status", status);
			} catch {
				this.dispatchCustomEvent("status", null);
			}
		}, 1e3);
	}
	/** False when the web session is on and no one is signed in to open it. */
	async addSocketAuth(params) {
		const requests = webSessionRequests();
		const sessionScope = requests && await requests.scope();
		if (sessionScope?.workspaceId) params.set("workspace_id", sessionScope.workspaceId);
		if (sessionScope) return true;
		try {
			const authToken = await (await this.getAuthStore())?.getAuthToken();
			if (authToken) params.set("token", authToken);
		} catch (error) {
			trackWsTokenUnavailable();
			console.warn("Could not get auth token for WebSocket connection:", error);
		}
		return !requests || params.has("token");
	}
	/**
	* Creates and connects a WebSocket for realtime updates
	* @param {boolean} isReconnect If the socket is connection is a reconnect attempt
	*/
	async createSocket(isReconnect) {
		if (this.socket) return;
		const generation = ++this.socketGeneration;
		let opened = false;
		const existingSession = window.name;
		const params = new URLSearchParams();
		if (existingSession) params.set("clientId", existingSession);
		const baseUrl = `${window.location.protocol === "https:" ? "wss" : "ws"}://${this.api_host}${this.api_base}/ws`;
		const query = params.toString();
		const wsUrl = query ? `${baseUrl}?${query}` : baseUrl;
		if (generation !== this.socketGeneration) return;
		const socket = new WebSocket(wsUrl);
		this.socket = socket;
		this.serverFeatureFlagsSettled.value = false;
		socket.binaryType = "arraybuffer";
		const settleTimer = setTimeout(() => {
			if (this.socket === socket && !this.serverFeatureFlagsSettled.value) this.serverFeatureFlagsSettled.value = true;
		}, SERVER_FEATURE_FLAGS_TIMEOUT_MS);
		socket.addEventListener("open", () => {
			opened = true;
			socket.send(JSON.stringify({
				type: "feature_flags",
				data: this.getClientFeatureFlags()
			}));
			if (isReconnect) this.dispatchCustomEvent("reconnected");
		});
		socket.addEventListener("error", () => {
			if (this.socket !== socket) return;
			socket.close();
			if (!isReconnect && !opened) this._pollQueue();
		});
		socket.addEventListener("close", () => {
			if (this.socket !== socket) return;
			this.serverFeatureFlagsSettled.value = true;
			clearTimeout(settleTimer);
			setTimeout(async () => {
				if (this.socket !== socket) return;
				this.socket = null;
				await this.createSocket(true);
			}, 300);
			if (opened) {
				this.dispatchCustomEvent("status", null);
				this.dispatchCustomEvent("reconnecting");
			}
		});
		socket.addEventListener("message", (event) => {
			if (this.socket !== socket) return;
			try {
				if (event.data instanceof ArrayBuffer) {
					const view = new DataView(event.data);
					const eventType = view.getUint32(0);
					switch (eventType) {
						case 3:
							try {
								const decoder3 = new TextDecoder();
								const rawData = event.data.slice(4);
								const rawView = new DataView(rawData);
								let offset = 0;
								let promptId;
								if (this.serverSupportsFeature("supports_progress_text_metadata")) {
									const promptIdLength = rawView.getUint32(offset);
									offset += 4;
									promptId = decoder3.decode(rawData.slice(offset, offset + promptIdLength));
									offset += promptIdLength;
								}
								const nodeIdLength = rawView.getUint32(offset);
								offset += 4;
								const nodeId = decoder3.decode(rawData.slice(offset, offset + nodeIdLength));
								offset += nodeIdLength;
								const text = decoder3.decode(rawData.slice(offset));
								this.dispatchCustomEvent("progress_text", {
									nodeId,
									text,
									...promptId !== void 0 && { prompt_id: promptId }
								});
							} catch (e) {
								console.warn("Failed to parse progress_text binary message", e);
							}
							break;
						case 1: {
							const imageType = view.getUint32(4);
							const imageData = event.data.slice(8);
							const imageBlob = new Blob([imageData], { type: imageType === 2 ? "image/png" : "image/jpeg" });
							this.dispatchCustomEvent("b_preview", imageBlob);
							break;
						}
						case 4: {
							const decoder4 = new TextDecoder();
							const metadataLength = view.getUint32(4);
							const metadataBytes = event.data.slice(8, 8 + metadataLength);
							const metadata = JSON.parse(decoder4.decode(metadataBytes));
							const imageData4 = event.data.slice(8 + metadataLength);
							const imageMime4 = metadata.image_type;
							const imageBlob4 = new Blob([imageData4], { type: imageMime4 });
							this.dispatchCustomEvent("b_preview_with_metadata", {
								blob: imageBlob4,
								nodeId: metadata.node_id,
								displayNodeId: metadata.display_node_id,
								parentNodeId: metadata.parent_node_id,
								realNodeId: metadata.real_node_id,
								jobId: metadata.prompt_id
							});
							this.dispatchCustomEvent("b_preview", imageBlob4);
							break;
						}
						default: console.error(`Unknown binary websocket message of type ${eventType}`);
					}
				} else {
					const msg = JSON.parse(event.data);
					switch (msg.type) {
						case "status":
							if (msg.data.sid) {
								const clientId = msg.data.sid;
								this.clientId = clientId;
								window.name = clientId;
								sessionStorage.setItem("clientId", clientId);
							}
							this.dispatchCustomEvent("status", msg.data.status ?? null);
							break;
						case "executing":
							this.dispatchCustomEvent("executing", msg.data.display_node || msg.data.node);
							break;
						case "execution_start":
						case "execution_error":
						case "execution_interrupted":
						case "execution_cached":
						case "execution_success":
						case "progress":
						case "progress_state":
						case "executed":
						case "promptQueued":
						case "logs":
						case "b_preview":
						case "notification":
							this.dispatchCustomEvent(msg.type, msg.data);
							break;
						case "graphChanged":
							this.dispatchCustomEvent("graphChanged", msg.data);
							this.dispatchCustomEvent("autoQueueGraphChanged");
							break;
						case "autoQueueGraphChanged":
							this.dispatchCustomEvent("autoQueueGraphChanged");
							break;
						case "feature_flags":
							this.serverFeatureFlags.value = msg.data;
							this.serverFeatureFlagsSettled.value = true;
							this.dispatchCustomEvent("feature_flags", msg.data);
							break;
						default: if (this._registered.has(msg.type)) super.dispatchEvent(new CustomEvent(msg.type, { detail: msg.data }));
						else if (!this.reportedUnknownMessageTypes.has(msg.type)) {
							this.reportedUnknownMessageTypes.add(msg.type);
							console.error(`Unknown message type ${msg.type}`);
						}
					}
				}
			} catch (error) {
				console.warn("Unhandled message:", event.data, error);
			}
		});
	}
	/**
	* Initialises sockets and realtime updates
	*/
	async init() {
		await this.createSocket();
	}
	/**
	* Tears down the active realtime socket and reconnects, re-authenticating
	* with the currently active account's token. Invoked on a direct identity
	* change so a tab cannot keep receiving the previous account's realtime
	* events over a handshake that was authenticated as that account.
	*/
	async resetSocket() {
		this.clientId = void 0;
		window.name = "";
		sessionStorage.removeItem("clientId");
		await this.replaceSocket();
	}
	/**
	* Re-handshakes the socket for the same account, keeping its client id, so
	* a new web session workspace takes effect. Does nothing before init().
	*/
	async reconnectSocket() {
		if (this.socketGeneration === 0) return;
		await this.replaceSocket();
	}
	async replaceSocket() {
		const previous = this.socket;
		this.serverFeatureFlagsSettled.value = false;
		this.socket = null;
		if (previous && previous.readyState !== WebSocket.CLOSED) try {
			previous.close();
		} catch {}
		await this.createSocket();
	}
	/**
	* Gets a list of extension urls
	*/
	async getExtensions() {
		const resp = await this.fetchApi("/extensions", { cache: "no-store" });
		return zGetExtensionsResponse.parse(await resp.json()).filter((url) => !/(?:^|\/)(?:imageFeed|image_feed|image-feed)\.js(?:\?|$)/i.test(url));
	}
	/**
	* Gets the available workflow templates from custom nodes.
	* @returns A map of custom_node names and associated template workflow names.
	*/
	async getWorkflowTemplates() {
		let index={};
        try {
          const response=await this.fetchApi("/workflow_templates");
          if(response.ok)index=await response.json();
        } catch(error){console.warn("Host template index unavailable",error);}
        try {
          const local=window.ComfierApp?.getWorkspaceMode?.()==="local-lab"||Array.isArray(index.ComfierUI)&&index.ComfierUI.includes("Native_Wan_T2V");
          return templates38(index,await this.getNodeDefs(),local);
        } catch(error){console.warn("Bundled template lookup failed",error);return index;}
	}
	/**
	* Gets the index of core workflow templates.
	* @param locale Optional locale code (e.g., 'en', 'fr', 'zh') to load localized templates
	*/
	async getCoreWorkflowTemplates(locale) {
		const fileName = locale && locale !== "en" ? `index.${locale}.json` : "index.json";
		try {
			const res = await axios.get(this.fileURL(`/templates/${fileName}`));
			return String(res.headers["content-type"] ?? "").includes("application/json") ? res.data : [];
		} catch (error) {
			if (locale && locale !== "en") {
				console.warn(`Localized templates for '${locale}' not found, falling back to English`);
				return this.getCoreWorkflowTemplates();
			}
			console.error("Error loading core workflow templates:", error);
			return [];
		}
	}
	/**
	* Gets a list of embedding names
	* @throws When the request fails or the response does not match the schema
	*/
	async getEmbeddings() {
		const resp = await this.fetchApi("/embeddings", { cache: "no-store" });
		if (!resp.ok) throw new Error(`Failed to fetch /embeddings: ${resp.status}`);
		return zGetEmbeddingsResponse.parse(await resp.json());
	}
	/**
	* Loads node object definitions for the graph
	* @returns The node definitions
	*/
	async getNodeDefs() {
		return describe38(await (await this.fetchApi("/object_info", { cache: "no-store" })).json());
	}
	/**
	* Queues a prompt to be executed
	* @param {number} number The index at which to queue the prompt, passing -1 will insert the prompt at the front of the queue
	* @param {object} data The prompt data to queue
	* @param {QueuePromptOptions} options Optional execution options
	* @throws {PromptExecutionError} If the prompt fails to execute
	*/
	async queuePrompt(number, data, options) {
		const { output: prompt, workflow: sourceWorkflow } = data;
		const workflow = window.__comfierThemeStudio?.withWorkflowTheme?.(sourceWorkflow) || sourceWorkflow;
		const body = {
			client_id: this.clientId ?? "",
			prompt,
			...options?.partialExecutionTargets && { partial_execution_targets: options.partialExecutionTargets },...options?.workflowPath && {workflow_path:options.workflowPath},
			extra_data: {
				auth_token_comfy_org: this.authToken,
				api_key_comfy_org: this.apiKey,
				comfy_usage_source: "comfyui-frontend",
				extra_pnginfo: { workflow },
				...options?.previewMethod && options.previewMethod !== "default" && { preview_method: options.previewMethod }
			}
		};
		if (number === -1) body.front = true;
		else if (number != 0) body.number = number;
		window.__comfierDevice?.trackPrompt("queue-request");
		const res = await this.fetchApi("/prompt", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		});
		if (res.status !== 200) {
			const text = await res.text();
			let errorResponse;
			try {
				errorResponse = JSON.parse(text);
			} catch {
				errorResponse = { error: {
					type: "server_error",
					message: `${res.status} ${res.statusText}`,
					details: text
				} };
			}
			throw new PromptExecutionError(errorResponse, res.status);
		}
		return await res.json();
	}
	/**
	* Gets the list of assets and models referenced by a prompt that would
	* need user consent before sharing.
	*/
	async getShareableAssets(prompt, options) {
		const body = { workflow_api_json: prompt };
		if (options?.owned !== void 0) body.owned = options.owned;
		const res = await this.fetchApi("/assets/from-workflow", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		});
		if (res.status !== 200) throw new Error(`Failed to fetch shareable assets: ${res.status}`);
		const data = await res.json();
		return zPostAssetsFromWorkflowResponse.parse(data);
	}
	/**
	* Gets a list of model folder keys (eg ['checkpoints', 'loras', ...])
	* @returns The list of model folder keys
	*/
	async getModelFolders() {
		const res = await this.fetchApi(`/experiment/models`);
		if (res.status === 404) return [];
		const folderBlacklist = ["configs", "custom_nodes"];
		return (await res.json()).filter((folder) => !folderBlacklist.includes(folder.name));
	}
	/**
	* Gets a list of models in the specified folder
	* @param {string} folder The folder to list models from, such as 'checkpoints'
	* @returns The list of model filenames within the specified folder
	*/
	async getModels(folder) {
		const res = await this.fetchApi(`/experiment/models/${folder}`);
		if (res.status === 404) return [];
		return await res.json();
	}
	/**
	* Gets the metadata for a model
	* @param {string} folder The folder containing the model
	* @param {string} model The model to get metadata for
	* @returns The metadata for the model
	*/
	async viewMetadata(folder, model) {
		const res = await this.fetchApi(`/view_metadata/${folder}?filename=${encodeURIComponent(model)}`);
		const rawResponse = await res.text();
		if (!rawResponse) return null;
		try {
			return JSON.parse(rawResponse);
		} catch (error) {
			console.error("Error viewing metadata", res.status, res.statusText, rawResponse, error);
			return null;
		}
	}
	/**
	* Loads a list of items (queue or history)
	* @param {string} type The type of items to load, queue or history
	* @returns The items of the specified type grouped by their status
	*/
	async getItems(type) {
		if (type === "queue") return this.getQueue();
		return this.getHistory();
	}
	/**
	* Gets the current state of the queue
	* @returns The currently running and queued items
	*/
	async getQueue(options) {
		try {
			return await fetchQueue(this.fetchApi.bind(this), options);
		} catch (error) {
			if (options?.throwOnError) throw error;
			console.error("Failed to fetch queue:", error);
			return {
				Running: [],
				Pending: []
			};
		}
	}
	/**
	* Gets the prompt execution history
	* @returns Prompt history including node outputs
	*/
	async getHistory(max_items = 200, options) {
		try {
			return await fetchHistory(this.fetchApi.bind(this), max_items, options?.offset);
		} catch (error) {
			console.error(error);
			return [];
		}
	}
	/**
	* Gets detailed job info including outputs and workflow
	* @param jobId The job ID
	* @returns Full job details or undefined if not found
	*/
	async getJobDetail(jobId) {
		return fetchJobDetail(this.fetchApi.bind(this), jobId);
	}
	/**
	* Gets a job's output assets, each resolved to a real asset entity with
	* per-output node context. Returns an empty list when the endpoint is
	* unavailable (e.g. non-cloud distributions).
	* @param jobId The job ID
	* @returns The job's output assets and whether the list is exhaustive
	*/
	async getJobAssets(jobId) {
		return fetchJobAssets(this.fetchApi.bind(this), jobId);
	}
	/**
	* Gets system & device stats
	* @returns System stats such as python version, OS, per device info
	*/
	async getSystemStats() {
		return await (await this.fetchApi("/system_stats")).json();
	}
	/**
	* Sends a POST request to the API
	* @param {*} type The endpoint to post to
	* @param {*} body Optional POST data
	*/
	async _postItem(type, body) {
		try {
			await this.fetchApi("/" + type, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: body ? JSON.stringify(body) : void 0
			});
		} catch (error) {
			console.error(error);
		}
	}
	/**
	* Deletes an item from the specified list
	* @param {string} type The type of item to delete, queue or history
	* @param {number} id The id of the item to delete
	*/
	async deleteItem(type, id) {
		await this._postItem(type, { delete: [id] });
	}
	/**
	* Clears the specified list
	* @param {string} type The type of list to clear, queue or history
	*/
	async clearItems(type) {
		await this._postItem(type, { clear: true });
	}
	/**
	* Interrupts the execution of the running job. If runningJobId is provided,
	* it is included in the payload as a helpful hint to the backend.
	* @param {string | null} [runningJobId] Optional Running Job ID to interrupt
	*/
	async interrupt(runningJobId) {
		await this._postItem("interrupt", runningJobId ? { prompt_id: runningJobId } : void 0);
	}
	/**
	* Cancels a single job by id via `POST /api/jobs/{job_id}/cancel` (idempotent:
	* already-terminal jobs are a no-op). Requires runtime parity — not every
	* runtime exposes this endpoint yet; do not merge callers before parity lands.
	*
	* @param {string} jobId The id of the job to cancel
	*/
	async cancelJob(jobId) {
		const res = await this.fetchApi(`/jobs/${encodeURIComponent(jobId)}/cancel`, { method: "POST" });
		if (!res.ok) {
			const body = await res.text().catch(() => "");
			throw new Error(`Failed to cancel job ${jobId}: ${res.status}${body ? ` — ${body}` : ""}`);
		}
	}
	/**
	* Cancels multiple jobs in a single request via `POST /api/jobs/cancel` with
	* body `{ job_ids: [...] }`. Already-terminal jobs are no-ops. Same runtime
	* parity requirement as {@link cancelJob}.
	*
	* @param {string[]} jobIds The ids of the jobs to cancel
	*/
	async cancelJobs(jobIds) {
		if (!jobIds.length) return;
		const res = await this.fetchApi("/jobs/cancel", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ job_ids: jobIds })
		});
		if (!res.ok) {
			const body = await res.text().catch(() => "");
			throw new Error(`Failed to cancel jobs: ${res.status}${body ? ` — ${body}` : ""}`);
		}
	}
	/**
	* Gets user configuration data and where data should be stored
	*/
	async getUserConfig() {
		return (await this.fetchApi("/users")).json();
	}
	/**
	* Creates a new user
	* @param { string } username
	* @returns The fetch response
	*/
	createUser(username) {
		return this.fetchApi("/users", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ username })
		});
	}
	/**
	* Gets all setting values for the current user
	* @returns { Promise<string, unknown> } A dictionary of id -> value
	*/
	async getSettings() {
		if (window.ComfierApp && !window.__comfierDevice) throw new Error("Device preferences are unavailable");
		return window.__comfierDevice ? window.__comfierDevice.preferences.read(() => this.loadHostSettings()) : this.loadHostSettings();
	}
	async loadHostSettings() {
		const resp = await this.fetchApi("/settings");
		if (resp.status == 401) throw new UnauthorizedError(`Failed to load settings: 401 ${resp.statusText || "Unauthorized"}`);
		return await resp.json();
	}
	/**
	* Gets a setting for the current user
	* @param { string } id The id of the setting to fetch
	* @returns { Promise<unknown> } The setting value
	*/
	async getSetting(id) {
		return (await this.getSettings())[id];
	}
	/**
	* Stores a dictionary of settings for the current user
	*/
	async storeSettings(settings) {
		if (window.ComfierApp && !window.__comfierDevice) throw new Error("Device preferences are unavailable");
		if (window.__comfierDevice) return window.__comfierDevice.preferences.write(settings, () => this.loadHostSettings());
		return this.fetchApi("/settings", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(settings)
		});
	}
	/**
	* Stores a setting for the current user
	*/
	async storeSetting(id, value) {
		if (window.ComfierApp && !window.__comfierDevice) throw new Error("Device preferences are unavailable");
		if (window.__comfierDevice) return window.__comfierDevice.preferences.write({ [id]: value }, () => this.loadHostSettings());
		return this.fetchApi(`/settings/${encodeURIComponent(id)}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(value)
		});
	}
	/**
	* Gets a user data file for the current user
	*/
	async getUserData(file, options) {
		if (sharedWorkflowBridge() && sharedWorkflowPath(file)) { await migrateBackendWorkflows(this); return sharedWorkflowResponse(sharedWorkflowCall({ action: "read", path: file })); }
		return this.fetchApi(`/userdata/${encodeURIComponent(file)}`, options);
	}
	/**
	* Stores a user data file for the current user
	* @param { string } file The name of the userdata file to save
	* @param { unknown } data The data to save to the file
	* @param { RequestInit & { stringify?: boolean, throwOnError?: boolean } } [options]
	* @returns { Promise<Response> }
	*/
	async storeUserData(file, data, options = {
		overwrite: true,
		stringify: true,
		throwOnError: true,
		full_info: false
	}) {
        if (sharedWorkflowBridge() && sharedWorkflowPath(file)) {
            await migrateBackendWorkflows(this);
            const result = sharedWorkflowCall({ action: "write", path: file, content: options.stringify ? JSON.stringify(data) : typeof data === "string" ? data : JSON.stringify(data), overwrite: options.overwrite !== false });
            if (result.status !== 200 && options.throwOnError !== false) throw Error("Error saving shared workflow: " + result.body);
            return sharedWorkflowResponse(result);
        }
		const resp = await this.fetchApi(`/userdata/${encodeURIComponent(file)}?overwrite=${options.overwrite}&full_info=${options.full_info}`, {
			method: "POST",
			body: options.stringify ? JSON.stringify(data) : data,
			...options
		});
		if (resp.status !== 200 && options.throwOnError !== false) throw new Error(`Error storing user data file '${file}': ${resp.status} ${(await resp).statusText}`);
		return notifyHostWorkflow(this,file,resp);
	}
	/**
	* Deletes a user data file for the current user
	* @param { string } file The name of the userdata file to delete
	*/
	async deleteUserData(file) {
		if (sharedWorkflowBridge() && sharedWorkflowPath(file)) { await migrateBackendWorkflows(this); return sharedWorkflowResponse(sharedWorkflowCall({ action: "delete", path: file })); }
		return notifyHostWorkflow(this,file,await this.fetchApi(`/userdata/${encodeURIComponent(file)}`, { method: "DELETE" }));
	}
	/**
	* Move a user data file for the current user
	* @param { string } source The userdata file to move
	* @param { string } dest The destination for the file
	*/
	async moveUserData(source, dest, options = { overwrite: false }) {
		if (sharedWorkflowBridge() && sharedWorkflowPath(source) && sharedWorkflowPath(dest)) { await migrateBackendWorkflows(this); return sharedWorkflowResponse(sharedWorkflowCall({ action: "move", path: source, target: dest, overwrite: options.overwrite === true })); }
		return notifyHostWorkflow(this,source,await this.fetchApi(`/userdata/${encodeURIComponent(source)}/move/${encodeURIComponent(dest)}?overwrite=${options.overwrite}`, { method: "POST" }));
	}
	async listUserDataFullInfo(dir) {
		const trimmedDir = trimEnd(dir, "/");
        if (sharedWorkflowBridge() && (trimmedDir === "workflows" || sharedWorkflowPath(trimmedDir))) {
            await migrateBackendWorkflows(this,true);
            const result = sharedWorkflowCall({ action: "list", dir: trimmedDir });
            if (result.status !== 200) throw Error("Error listing shared workflows: " + result.body);
            return result.body;
        }
		const resp = await this.fetchApi(`/userdata?dir=${encodeURIComponent(trimmedDir)}&recurse=true&split=false&full_info=true`);
		if (resp.status === 404) return [];
		if (resp.status !== 200) throw new Error(`Error getting user data list '${trimmedDir}': ${resp.status} ${resp.statusText}`);
		return resp.json();
	}
	async getGlobalSubgraphData(id) {
		const resp = await api.fetchApi("/global_subgraphs/" + id);
		if (resp.status !== 200) throw new Error(`Failed to fetch global subgraph '${id}': ${resp.status} ${resp.statusText}`);
		const subgraph = await resp.json();
		if (typeof subgraph !== "object" || subgraph === null || !("data" in subgraph) || typeof subgraph.data !== "string" || !subgraph.data) throw new Error(`Global subgraph '${id}' returned empty data`);
		return subgraph.data;
	}
	async getGlobalSubgraphs() {
		const resp = await api.fetchApi("/global_subgraphs");
		if (resp.status !== 200) return {};
		const subgraphs = await resp.json();
		for (const [k, v] of Object.entries(subgraphs)) if (!v.data) v.data = this.getGlobalSubgraphData(k);
		return subgraphs;
	}
	async getLogs() {
		const url = this.internalURL("/logs");
		const { data } = await axios.get(url);
		if (typeof data === "string") return data;
		return data === void 0 ? "" : JSON.stringify(data, null, 2);
	}
	async getRawLogs() {
		const url = this.internalURL("/logs/raw");
		return (await axios.get(url)).data;
	}
	async subscribeLogs(enabled) {
		const url = this.internalURL("/logs/subscribe");
		return await axios.patch(url, {
			enabled,
			clientId: this.clientId
		});
	}
	async getFolderPaths() {
		const response = await axios.get(this.internalURL("/folder_paths")).catch(() => null);
		if (!response) return {};
		return response.data;
	}
	async freeMemory(options) {
		try {
			let mode = "";
			if (options.freeExecutionCache) mode = "{\"unload_models\": true, \"free_memory\": true}";
			else mode = "{\"unload_models\": true}";
			if ((await this.fetchApi(`/free`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: mode
			})).status === 200) {
				if (options.freeExecutionCache) useToastStore().add({
					severity: "success",
					summary: "Models and Execution Cache have been cleared.",
					life: 3e3
				});
				else useToastStore().add({
					severity: "success",
					summary: "Models have been unloaded.",
					life: 3e3
				});
			} else useToastStore().add({
				severity: "error",
				summary: "Unloading of models failed. Installed ComfyUI may be an outdated version."
			});
		} catch {
			useToastStore().add({
				severity: "error",
				summary: "An error occurred while trying to unload models."
			});
		}
	}
	/**
	* Gets the custom nodes i18n data from the server.
	*
	* @returns The custom nodes i18n data
	*/
	async getCustomNodesI18n() {
		return (await axios.get(this.apiURL("/i18n"))).data;
	}
	/**
	* Checks if the server supports a specific feature.
	* @param featureName The name of the feature to check (supports dot notation for nested values)
	* @returns true if the feature is supported, false otherwise
	*/
	serverSupportsFeature(featureName) {
		const override = /* @__PURE__ */ getDevOverride(featureName);
		if (override !== void 0) return override;
		return get(this.serverFeatureFlags.value, featureName) === true;
	}
	/**
	* Gets a server feature flag value.
	* @param featureName The name of the feature to get (supports dot notation for nested values)
	* @param defaultValue The default value if the feature is not found
	* @returns The feature value or default
	*/
	getServerFeature(featureName, defaultValue) {
		const override = /* @__PURE__ */ getDevOverride(featureName);
		if (override !== void 0) return override;
		return get(this.serverFeatureFlags.value, featureName, defaultValue);
	}
	/**
	* Gets all server feature flags.
	* @returns Copy of all server feature flags
	*/
	getServerFeatures() {
		return { ...this.serverFeatureFlags.value };
	}
};
var api = new ComfyApi();
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.api = window.comfyAPI.api || {};
window.comfyAPI.api.UnauthorizedError = UnauthorizedError;
window.comfyAPI.api.PromptExecutionError = PromptExecutionError;
window.comfyAPI.api.ComfyApi = ComfyApi;
window.comfyAPI.api.api = api;
//#endregion
export { provideWebSessionRequests as A, createSessionTokenMint as B, classifyAuthError as C, shouldRemintCloudRequest as D, fetchWithUnifiedRemint as E, createWebSession as F, isCredentialFresh as G, DEFAULT_FRESH_MARGIN_MS as H, deleteWebSession as I, exchangeToken as J, selectFreshCredential as K, readWebSession as L, webSessionRequests as M, webSessionResourceHeader as N, WebSessionTokenError as O, webSessionSend as P, resetMediaSources as Q, revokeAllWebSessions as R, authErrorMessage as S, attachUnifiedRemintInterceptor as T, createCredentialCache as U, timedSignal as V, decodeAdopted as W, ssoRequiredOrganizationId as X, isSsoRequiredRefusal as Y, mediaSource as Z, toLinkId as _, extractApiPrompt as a, webSessionUser as b, resultItemType as c, zDeclaredModelFile as d, zLegacyLoadableWorkflow as f, parseLinkId as g, toRerouteId as h, api as i, signedInOnWebSession as j, fetchOnWebSession as k, validateComfyWorkflow as l, zNodePackMetadata as m, PromptExecutionError as n, extractWorkflow as o, zModelFile as p, abortable as q, UnauthorizedError as r, zResultItem as s, ComfyApi as t, zClipboardItems as u, isWidgetValue as v, severityForAuthError as w, firebaseIdentity as x, getSessionOverride as y, SessionTokenError as z };
