##**ElevationView**

A simple chrome extension to view the elevation of street view panoramas. Note that this only works if the elevation is indeed available for the given panorama. Most official and third party coverages have elevation with a few exceptions (the old roof rack pickup truck coverage in Kenya doesn't have elevation data, other than this I haven't been able to find any more elevation-less coverage, even obscure trekkers seem to have it).

<img width="390" height="166" alt="image" src="https://github.com/user-attachments/assets/eaa299b1-c3da-4d96-a4b9-6732f7df9f44" />



##**Installation**

**Chrome/Edge**

1.  Download manifest.json, [elevation.js](http://elevation.js) and [content.js](http://content.js) and keep them in a separate folder.
2.  Go to Extensions, turn on Developer Mode.
3.  Click Load Unpacked, select the folder containing the extension files.

*Firefox add-on is coming soon… (and a Tampermonkey script as well)*


##**Summary**

Here's a brief insight into how everything works:  
  
Google has an API endpoint called photometa to obtain street view metadata. We can send a request to photometa with these parameters: `authuser:"0", hl: "en", gl: "en"` and a protocol buffer that looks like this: `!1m4!1smaps_sv.tactile!11m2!2m1!1b1!2m2!1sen!2sin!3m3!1m2!1e${type}!2s${panoid}!4m61!1e1!1e2!1e3!1e4!1e5!1e6!1e8!1e12!1e17!2m1!1e1!4m1!1i48!5m1!1e1!5m1!1e2!6m1!1e1!6m1!1e2!9m36!1m3!1e2!2b1!3e2!1m3!1e2!2b0!3e3!1m3!1e3!2b1!3e2!1m3!1e3!2b0!3e3!1m3!1e8!2b0!3e3!1m3!1e1!2b0!3e3!1m3!1e4!2b0!3e3!1m3!1e10!2b1!3e2!1m3!1e10!2b0!3e3!11m2!3m1!4b1` to get the metadata. Every panorama has a pano id in its URL and a type: [https://www.google.com/maps/@-41.3161786,-72.9826891,56a,15y,60.05h,90.86t/data=!3m8!1e1!3m6!1s<mark>QcIO0hXE0TUuzNLvmJfqgA</mark>\!<mark style="background-color:#00ff00">2e0</mark>!5s20130401T000000!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-0.8565297696446095%26panoid%3D<mark>QcIO0hXE0TUuzNLvmJfqgA</mark>%26yaw%3D60.05131085401263!7i13312!8i6656?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D](https://www.google.com/maps/@-41.3161786,-72.9826891,56a,15y,60.05h,90.86t/data=!3m8!1e1!3m6!1sQcIO0hXE0TUuzNLvmJfqgA!2e0!5s20130401T000000!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-0.8565297696446095%26panoid%3DQcIO0hXE0TUuzNLvmJfqgA%26yaw%3D60.05131085401263!7i13312!8i6656?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D) (the highlights are panoid and type). 2e0 is for official coverage which would be type 2 and 2e10 is for unofficial coverage(including photospheres which most likely won't have elevation) which would be type 10. A response arrives from the endpoint once the request is sent, containing all sorts of information about the panorama including the elevation.


**More**
- I want to be able to see elevation when it's not included in the metadata, maybe by using an elevation model.
- I also plan to add a feature to show elevation wherever we place the marker and also compare elevations between two markers and much more miscellaneous features.
