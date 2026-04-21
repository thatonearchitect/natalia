var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama-1",
      "name": "Panorama 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.1316271166780183,
          "pitch": 0.4013586911130851,
          "rotation": 0,
          "target": "2-panorama1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-panorama2",
      "name": "Panorama(2)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6559449494408014,
          "pitch": 0.29660923189971555,
          "rotation": 0,
          "target": "0-panorama-1"
        },
        {
          "yaw": -0.03305827046438736,
          "pitch": 0.28128897409284903,
          "rotation": 0,
          "target": "2-panorama1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-panorama1",
      "name": "Panorama(1)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.30717867254148423,
          "pitch": 0.38030473934002096,
          "rotation": 0,
          "target": "1-panorama2"
        },
        {
          "yaw": -0.23309426141564416,
          "pitch": 0.25613085672597435,
          "rotation": 0,
          "target": "0-panorama-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
