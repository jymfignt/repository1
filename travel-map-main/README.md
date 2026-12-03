# 旅行地图

编辑 [data/places.json](data/places.json) 并把更改推送到 `main`。个人网站在访客打开或刷新地图时读取这个文件。GitHub 的缓存可能让新提交延迟几分钟显示。

每条记录填入地点名 `name`、坐标 `lat` 和 `lng`、日期 `date`（用 `YYYY-MM` 或 `YYYY-MM-DD`）及 `country`、`province`（中国省级地区）、`city`（所在城市）。日期未知时可省略。说明写入可选字段 `note`。同一条记录涉及多个城市时可用 `cities` 数组，涉及其他中国省级地区时可用 `provinces` 数组。

一般地点使用 `"type": "point"`。如果已有对应的地理边界，可以设为 `"type": "region"`，并把 GeoJSON 中的 `shapeName` 填入 `code`。没有对应边界时会使用坐标标记。页面按记录中的行政区字段去重，最新有日期的足迹代表数据覆盖到的行程时间。
