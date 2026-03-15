// 分类功能测试脚本
const http = require('http');

const options = {
    hostname: 'localhost',
    port: 8080,
    path: '/',
    method: 'GET',
    headers: {
        'User-Agent': 'CategoryTest/1.0'
    }
};

console.log('开始测试文章分类功能...\n');

const req = http.request(options, (res) => {
    console.log(`状态码: ${res.statusCode}`);
    console.log(`状态消息: ${res.statusMessage}`);
    
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('\n=== 测试结果 ===\n');
        
        // 测试1: 检查分类标签是否存在
        const categoryTabsMatch = data.match(/class="category-tabs"/);
        if (categoryTabsMatch) {
            console.log('✅ 测试1: 分类标签容器存在');
            
            // 提取分类标签数量
            const tabMatches = data.match(/class="category-tab"/g);
            if (tabMatches && tabMatches.length === 3) {
                console.log(`✅ 测试1.1: 找到 ${tabMatches.length} 个分类标签 (全部文章, 技术文章, 诗歌作品)`);
            } else {
                console.log(`❌ 测试1.1: 分类标签数量不正确，找到 ${tabMatches ? tabMatches.length : 0} 个`);
            }
        } else {
            console.log('❌ 测试1: 分类标签容器不存在');
        }
        
        // 测试2: 检查文章分类容器
        const techArticlesMatch = data.match(/id="tech-articles"/);
        const poemArticlesMatch = data.match(/id="poem-articles"/);
        
        if (techArticlesMatch && poemArticlesMatch) {
            console.log('✅ 测试2: 文章分类容器存在 (tech-articles 和 poem-articles)');
        } else {
            console.log('❌ 测试2: 文章分类容器缺失');
            if (!techArticlesMatch) console.log('   - 缺少 tech-articles');
            if (!poemArticlesMatch) console.log('   - 缺少 poem-articles');
        }
        
        // 测试3: 检查JavaScript函数
        const initCategoryTabsMatch = data.match(/function initCategoryTabs\(\)/);
        if (initCategoryTabsMatch) {
            console.log('✅ 测试3: initCategoryTabs 函数存在');
        } else {
            console.log('❌ 测试3: initCategoryTabs 函数不存在');
        }
        
        // 测试4: 检查函数调用
        const initCategoryTabsCallMatch = data.match(/initCategoryTabs\(\);/);
        if (initCategoryTabsCallMatch) {
            console.log('✅ 测试4: initCategoryTabs() 调用存在');
        } else {
            console.log('❌ 测试4: initCategoryTabs() 调用不存在');
        }
        
        // 测试5: 检查DOMContentLoaded事件监听器
        const domContentLoadedMatch = data.match(/document\.addEventListener\('DOMContentLoaded'/);
        if (domContentLoadedMatch) {
            console.log('✅ 测试5: DOMContentLoaded 事件监听器存在');
        } else {
            console.log('❌ 测试5: DOMContentLoaded 事件监听器不存在');
        }
        
        // 测试6: 检查文章数量
        const techArticleCount = (data.match(/<article class="post-card"/g) || []).length;
        const poemArticleCount = (data.match(/<article class="post-card poem-card"/g) || []).length;
        
        console.log(`\n📊 文章统计:`);
        console.log(`   技术文章: ${techArticleCount} 篇`);
        console.log(`   诗歌作品: ${poemArticleCount} 篇`);
        console.log(`   总计: ${techArticleCount + poemArticleCount} 篇`);
        
        // 测试7: 检查诗歌内容
        const poemTitleMatch = data.match(/《雪辞夕颜》/);
        const poemJapaneseMatch = data.match(/《雪辞夕顔》/);
        
        if (poemTitleMatch && poemJapaneseMatch) {
            console.log('✅ 测试7: 诗歌《雪辞夕颜》内容完整 (包含中日文版本)');
        } else {
            console.log('❌ 测试7: 诗歌内容不完整');
            if (!poemTitleMatch) console.log('   - 缺少中文标题');
            if (!poemJapaneseMatch) console.log('   - 缺少日文标题');
        }
        
        console.log('\n=== 测试完成 ===');
        console.log('\n建议:');
        console.log('1. 打开浏览器访问 http://localhost:8080/');
        console.log('2. 点击分类标签测试切换功能');
        console.log('3. 验证文章显示/隐藏是否正确');
        console.log('4. 检查加载动画和所有美术效果');
        
        // 总体评估
        const totalTests = 7;
        let passedTests = 0;
        
        if (categoryTabsMatch) passedTests++;
        if (techArticlesMatch && poemArticlesMatch) passedTests++;
        if (initCategoryTabsMatch) passedTests++;
        if (initCategoryTabsCallMatch) passedTests++;
        if (domContentLoadedMatch) passedTests++;
        if (techArticleCount > 0 && poemArticleCount > 0) passedTests++;
        if (poemTitleMatch && poemJapaneseMatch) passedTests++;
        
        console.log(`\n📈 总体通过率: ${passedTests}/${totalTests} (${Math.round(passedTests/totalTests*100)}%)`);
        
        if (passedTests === totalTests) {
            console.log('🎉 所有测试通过！分类功能已成功实现。');
        } else {
            console.log('⚠️  部分测试未通过，请检查代码实现。');
        }
    });
});

req.on('error', (error) => {
    console.error('请求错误:', error.message);
    console.log('\n请确保本地服务器正在运行:');
    console.log('1. cd clean-blog');
    console.log('2. python3 -m http.server 8080');
});

req.end();